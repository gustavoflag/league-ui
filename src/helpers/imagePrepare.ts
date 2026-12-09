/**
 * Shrinks an image in the browser before it is uploaded, so storage holds one small master and
 * delivery needs no Cloudinary transformations.
 *
 * Nothing is ever cropped — the apps crop with `object-cover`. Instead:
 *  - "cover" (photos) scales the short side down to `size`, so the image still fills a square
 *    slot of that size.
 *  - "contain" (helmets, logos) scales the long side down to `size`, keeping transparency.
 *
 * 480 covers the largest slot in either app (192px, `w-48`) at 2x with room to spare.
 */
export type ImageFit = "cover" | "contain";

export interface PrepareImageOptions {
  size?: number;
  fit?: ImageFit;
  /** Keep an alpha channel: helmets, logos and photos with the background removed. */
  keepAlpha?: boolean;
  quality?: number;
}

export interface DecodedImage {
  width: number;
  height: number;
  source: CanvasImageSource;
  close?: () => void;
}

export interface ImagePrepareDeps {
  decode: (file: Blob) => Promise<DecodedImage>;
  encode: (image: DecodedImage, width: number, height: number, type: string, quality: number) => Promise<Blob | null>;
}

export const DEFAULT_IMAGE_SIZE = 480;
const DEFAULT_QUALITY = 0.85;

/** Formats left untouched: vectors and animations would be ruined by a canvas round trip. */
const PASSTHROUGH_TYPES = new Set(["image/svg+xml", "image/gif"]);

export const computeTargetSize = (width: number, height: number, size: number, fit: ImageFit) => {
  const reference = fit === "cover" ? Math.min(width, height) : Math.max(width, height);
  const scale = Math.min(1, size / reference);

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
};

const browserDeps: ImagePrepareDeps = {
  decode: async (file) => {
    const bitmap = await createImageBitmap(file);

    return { width: bitmap.width, height: bitmap.height, source: bitmap, close: () => bitmap.close() };
  },
  encode: (image, width, height, type, quality) =>
    new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const context = canvas.getContext("2d");

      if (!context) {
        resolve(null);
        return;
      }

      context.imageSmoothingQuality = "high";
      context.drawImage(image.source, 0, 0, width, height);
      canvas.toBlob(resolve, type, quality);
    }),
};

const renameWithExtension = (name: string, type: string) => {
  const extension = type.split("/")[1] === "jpeg" ? "jpg" : type.split("/")[1];
  const base = name.replace(/\.[^.]+$/, "") || "image";

  return `${base}.${extension}`;
};

/**
 * Returns the file to upload: a resized webp, or the original when it is not a raster image,
 * cannot be decoded, or would not get any smaller.
 *
 * Browsers that cannot encode webp (older Safari hands back a PNG) fall back to JPEG, or PNG
 * when the alpha channel has to survive.
 */
export const prepareImage = async (
  file: File,
  options: PrepareImageOptions = {},
  deps: ImagePrepareDeps = browserDeps
): Promise<File> => {
  if (!file.type.startsWith("image/") || PASSTHROUGH_TYPES.has(file.type)) {
    return file;
  }

  const { size = DEFAULT_IMAGE_SIZE, fit = "cover", keepAlpha = false, quality = DEFAULT_QUALITY } = options;

  let image: DecodedImage;

  try {
    image = await deps.decode(file);
  } catch {
    return file;
  }

  try {
    const target = computeTargetSize(image.width, image.height, size, fit);
    let blob = await deps.encode(image, target.width, target.height, "image/webp", quality);

    if (!blob || blob.type !== "image/webp") {
      blob = await deps.encode(image, target.width, target.height, keepAlpha ? "image/png" : "image/jpeg", quality);
    }

    if (!blob || blob.size >= file.size) {
      return file;
    }

    return new File([blob], renameWithExtension(file.name, blob.type), { type: blob.type });
  } finally {
    image.close?.();
  }
};

export const DRIVER_PHOTO_PREPARE: PrepareImageOptions = { fit: "cover" };
/** Helmets and logos are mostly transparent PNGs drawn with `object-contain`. */
export const TRANSPARENT_ASSET_PREPARE: PrepareImageOptions = { fit: "contain", keepAlpha: true };
/** Cap on the picked file, before it is shrunk — matches the registry's driver photo limit. */
export const MAX_DRIVER_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
