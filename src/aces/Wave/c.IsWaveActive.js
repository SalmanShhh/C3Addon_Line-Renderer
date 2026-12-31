export const config = {
  listName: "Is wave active (old)",
  isDeprecated: true,
  displayText: "{my} wave is active",
  description: "Deprecated: compare the WaveMagnitude expression with 0 instead. True if the wave magnitude is greater than 0.",
  params: [],
};

export const expose = true;

export default function () {
  return this._waveMagnitude > 0;
}
