const photography = Object.entries(
  import.meta.glob("../../assets/photography/optimized/*.webp", {
    eager: true,
    import: "default",
  }),
).map(([path, image], index) => {
  const fileName = path.split("/").pop() || `photo-${index + 1}`;
  const label = fileName
    .replace(/\.[^/.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return { id: index + 1, label, image };
});

export default photography;