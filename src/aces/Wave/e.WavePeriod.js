export const config = {
  returnType: "number",
  description: "The duration of one wave cycle, in seconds.",
  params: [],
};

export const expose = true;

export default function () {
  return this.MeshWavePeriod;
}
