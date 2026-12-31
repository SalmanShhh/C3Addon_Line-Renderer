export const config = {
  returnType: "number",
  description: "The layout Y co-ordinate of a point.",
  params: [{ id: "index", name: "Index", desc: "The point to get. The first point is 0.", type: "number" }],
};

export const expose = true;

export default function (index) {
  return this.MeshGetPointY(index);
}
