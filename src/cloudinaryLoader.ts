export default function cloudinaryLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  const params = [
    "f_auto",
    "c_limit",
    `w_${width}`,
    `q_${quality || "auto"}`,
    "dpr_auto",
    "d_dormitorio_ig6v5k.webp",
  ];

  if (src.includes("res.cloudinary.com")) {
    const urlParts = src.split("/upload/");
    if (urlParts.length === 2) {
      const tail = urlParts[1];
      const cleanedTail = tail.replace(
        /^(?:[a-z_]+_[^/]+,)*[a-z_]+_[^/]+\//i,
        "",
      );
      return `${urlParts[0]}/upload/${params.join(",")}/${cleanedTail}`;
    }
  }

  const cloudName = "dwvruzkll";
  if (src.startsWith("http")) {
    return `https://res.cloudinary.com/${cloudName}/image/fetch/${params.join(",")}/${src}`;
  }

  return `${src}?w=${width}`;
}
