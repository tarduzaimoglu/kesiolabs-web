// Two distinct published LM2000 filenames have byte-identical source JPEGs.
// Use the previously verified lossless white-margin crop only for display.
export function getProductDisplayImage(url: string | null | undefined) {
  const source = url?.split("?")[0].split("/").pop();
  if (source === "da0edf71db_fd10b95547.jpg" || source === "da0edf71db_d710c3ae0c.jpg") return "/categories/optical-microscope-display.png";
  return url || null;
}
