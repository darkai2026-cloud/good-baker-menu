type AssetPointer = {
  url: string;
};

const pointers = import.meta.glob<AssetPointer>("./*-cutout.webp.asset.json", {
  eager: true,
  import: "default",
});

export const menuImages: Record<string, string> = Object.fromEntries(
  Object.entries(pointers).map(([path, pointer]) => {
    const filename = path.split("/").pop() ?? path;
    const key = filename.replace(/-cutout\.webp\.asset\.json$/, "");
    return [key, pointer.url];
  }),
);
