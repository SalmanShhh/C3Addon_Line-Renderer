export const config = {
  returnType: "number",
  description: "How far the wave moves the line either side, in pixels. 0 if there is no wave.",
  params: [],
};

export const expose = true;

export default function () {
  return this.MeshWaveMagnitude;
}
