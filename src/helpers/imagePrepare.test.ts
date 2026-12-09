import { computeTargetSize, prepareImage, type DecodedImage, type ImagePrepareDeps } from "./imagePrepare";

const makeFile = (bytes: number, type: string, name = "photo.jpg") => new File([new Uint8Array(bytes)], name, { type });

const makeDeps = (width: number, height: number, results: Array<Blob | null>) => {
  const close = vi.fn();
  const image: DecodedImage = { width, height, source: {} as CanvasImageSource, close };
  const deps: ImagePrepareDeps = {
    decode: vi.fn(async () => image),
    encode: vi.fn(async () => results.shift() ?? null),
  };

  return { deps, close };
};

describe("ImagePrepareHelper", () => {
  describe("computeTargetSize", () => {
    it("cover scales the short side to the target and keeps the aspect", () => {
      expect(computeTargetSize(3000, 4000, 480, "cover")).toEqual({ width: 480, height: 640 });
    });

    it("contain scales the long side to the target", () => {
      expect(computeTargetSize(3000, 4000, 480, "contain")).toEqual({ width: 360, height: 480 });
    });

    it("never upscales and never goes below one pixel", () => {
      expect(computeTargetSize(200, 100, 480, "cover")).toEqual({ width: 200, height: 100 });
      expect(computeTargetSize(10000, 1, 480, "contain")).toEqual({ width: 480, height: 1 });
    });
  });

  describe("prepareImage", () => {
    it("passes non-images, SVGs and GIFs through untouched", async () => {
      const { deps } = makeDeps(1, 1, []);

      for (const file of [makeFile(10, "application/pdf"), makeFile(10, "image/svg+xml"), makeFile(10, "image/gif")]) {
        expect(await prepareImage(file, {}, deps)).toBe(file);
      }

      expect(deps.decode).not.toHaveBeenCalled();
    });

    it("re-encodes a large photo as webp at the cover size and renames it", async () => {
      const { deps, close } = makeDeps(3000, 4000, [new Blob([new Uint8Array(100)], { type: "image/webp" })]);
      const result = await prepareImage(makeFile(5000, "image/jpeg", "me.final.jpeg"), {}, deps);

      expect(deps.encode).toHaveBeenCalledWith(expect.anything(), 480, 640, "image/webp", 0.85);
      expect(result.type).toBe("image/webp");
      expect(result.name).toBe("me.final.webp");
      expect(close).toHaveBeenCalled();
    });

    it("falls back to jpeg when the browser cannot encode webp", async () => {
      const { deps } = makeDeps(1000, 1000, [
        new Blob([new Uint8Array(100)], { type: "image/png" }),
        new Blob([new Uint8Array(80)], { type: "image/jpeg" }),
      ]);
      const result = await prepareImage(makeFile(5000, "image/png", "p.png"), { size: 100, quality: 0.5 }, deps);

      expect(deps.encode).toHaveBeenLastCalledWith(expect.anything(), 100, 100, "image/jpeg", 0.5);
      expect(result.name).toBe("p.jpg");
    });

    it("falls back to png when transparency has to survive", async () => {
      const { deps } = makeDeps(1000, 500, [null, new Blob([new Uint8Array(80)], { type: "image/png" })]);
      const result = await prepareImage(makeFile(5000, "image/png", "helmet.png"), { fit: "contain", keepAlpha: true }, deps);

      expect(deps.encode).toHaveBeenLastCalledWith(expect.anything(), 480, 240, "image/png", 0.85);
      expect(result.type).toBe("image/png");
    });

    it("keeps the original when the result would not be smaller or encoding fails", async () => {
      const original = makeFile(50, "image/jpeg");
      const bigger = makeDeps(100, 100, [new Blob([new Uint8Array(60)], { type: "image/webp" })]);
      const failed = makeDeps(100, 100, [null, null]);

      expect(await prepareImage(original, {}, bigger.deps)).toBe(original);
      expect(await prepareImage(original, {}, failed.deps)).toBe(original);
    });

    it("keeps the original when the image cannot be decoded", async () => {
      const original = makeFile(50, "image/heic");
      const deps: ImagePrepareDeps = { decode: vi.fn(async () => Promise.reject(new Error("nope"))), encode: vi.fn() };

      expect(await prepareImage(original, {}, deps)).toBe(original);
      expect(deps.encode).not.toHaveBeenCalled();
    });

    it("names an extensionless file", async () => {
      const { deps } = makeDeps(1000, 1000, [new Blob([new Uint8Array(10)], { type: "image/webp" })]);

      expect((await prepareImage(makeFile(500, "image/jpeg", ".jpg"), {}, deps)).name).toBe("image.webp");
    });
  });

  describe("default browser deps", () => {
    const drawImage = vi.fn();

    beforeEach(() => {
      vi.stubGlobal("createImageBitmap", vi.fn(async () => ({ width: 2000, height: 1000, close: vi.fn() })));
    });

    afterEach(() => {
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
    });

    it("decodes with createImageBitmap and draws onto a canvas at the target size", async () => {
      vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ drawImage } as unknown as CanvasRenderingContext2D);
      vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(function (this: HTMLCanvasElement, callback, type) {
        callback(new Blob([new Uint8Array(10)], { type: type ?? "image/png" }));
      });

      const result = await prepareImage(makeFile(5000, "image/jpeg"));

      expect(drawImage).toHaveBeenCalledWith(expect.anything(), 0, 0, 960, 480);
      expect(result.type).toBe("image/webp");
    });

    it("keeps the original when the canvas has no 2d context", async () => {
      vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
      const original = makeFile(5000, "image/jpeg");

      expect(await prepareImage(original)).toBe(original);
    });
  });
});
