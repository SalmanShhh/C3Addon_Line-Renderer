export const config = {
  returnType: "number",
  description: "How much of the image is drawn between a point and the next, in pixels.",
  params: [{ id: "index", name: "Index", desc: "The point to get. The first point is 0.", type: "number" }],
};

export const expose = true;

export default function (index) {
  return this.MeshGetPointTextureWidth(index);
}
