const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const MAX_SIDE = 2000;

export const cloudinaryUrl = (url, transform) => {
  if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url;
  }
  return url.replace("/upload/", `/upload/${transform}/`);
};

export const thumbUrl = (url, size = 400) =>
  cloudinaryUrl(url, `c_fill,w_${size},h_${size},q_auto,f_auto`);

export const faceUrl = (url, size = 200) =>
  cloudinaryUrl(url, `c_fill,g_face,w_${size},h_${size},q_auto,f_auto`);

export const largeUrl = (url) =>
  cloudinaryUrl(url, "c_limit,w_1600,h_1600,q_auto,f_auto");

const loadBitmap = (file) =>
  createImageBitmap(file, { imageOrientation: "from-image" });

const toBlob = (canvas, quality) =>
  new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));

export const prepareImage = async (file) => {
  const resizable = /^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type);

  if (!resizable) {
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error(`${file.name} is larger than 5MB`);
    }
    return file;
  }

  if (file.size <= 1024 * 1024) return file;

  try {
    const bitmap = await loadBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();

    let blob = await toBlob(canvas, 0.85);
    if (blob && blob.size > MAX_UPLOAD_BYTES) blob = await toBlob(canvas, 0.65);

    if (blob && blob.size < file.size) {
      const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
      return new File([blob], name, { type: "image/jpeg" });
    }
  } catch {
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error(`${file.name} is larger than 5MB and could not be resized`);
    }
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(`${file.name} is larger than 5MB`);
  }

  return file;
};
