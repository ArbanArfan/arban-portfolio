const files = import.meta.glob<string>("../images/*.webp", { eager: true, import: "default" });
/** Image address by file name, without the extension. */
export function image(name: string) {
  const url = files[`../images/${name}.webp`];
  if (!url) throw new Error(`Missing image: ${name}`);
  return url;
}
