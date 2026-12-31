export const config = {
  returnType: "number",
  description: "How much of the image is drawn along the line, in pixels, including the ends. Close to LineLength unless some points have a fixed image width.",
  params: [],
};

export const expose = true;

export default function () {
  return this.MeshTextureLength;
}
