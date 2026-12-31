export const config = {
  returnType: "number",
  description: "The thickness of the line at a point, in pixels.",
  params: [{ id: "index", name: "Index", desc: "The point to get. The first point is 0.", type: "number" }],
};

export const expose = true;

export default function (index) {
  return this.MeshGetPointHeight(index);
}
