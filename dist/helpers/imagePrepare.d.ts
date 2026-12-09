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
export declare const DEFAULT_IMAGE_SIZE = 480;
export declare const computeTargetSize: (width: number, height: number, size: number, fit: ImageFit) => {
    width: number;
    height: number;
};
/**
 * Returns the file to upload: a resized webp, or the original when it is not a raster image,
 * cannot be decoded, or would not get any smaller.
 *
 * Browsers that cannot encode webp (older Safari hands back a PNG) fall back to JPEG, or PNG
 * when the alpha channel has to survive.
 */
export declare const prepareImage: (file: File, options?: PrepareImageOptions, deps?: ImagePrepareDeps) => Promise<File>;
export declare const DRIVER_PHOTO_PREPARE: PrepareImageOptions;
/** Helmets and logos are mostly transparent PNGs drawn with `object-contain`. */
export declare const TRANSPARENT_ASSET_PREPARE: PrepareImageOptions;
/** Cap on the picked file, before it is shrunk — matches the registry's driver photo limit. */
export declare const MAX_DRIVER_IMAGE_SIZE_BYTES: number;
