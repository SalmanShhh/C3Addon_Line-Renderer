export const config = {
  listName: "Smooth line",
  displayText: "Smooth {my} line with {0} segments between points",
  description: "Turn the line into a smooth curve through its current points. Run it once: each use adds more points.",
  params: [{ id: "subdivisions", name: "Segments between points", desc: "The number of straight segments drawn between each pair of existing points. More is smoother.", type: "number", initialValue: "3" }],
};

export const expose = true;

export default function (subdivisions) {
  this._replacePoints(this._catmullRom(this._points, subdivisions));
}
