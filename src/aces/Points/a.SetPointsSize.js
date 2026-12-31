export const config = {
  listName: "Set point size",
  highlight: true,
  displayText: "Set {my} point {0} height to {1}, image width {2}",
  description: "Set how thick the line is at one point, or at every point.",
  params: [
    { id: "index", name: "Index", desc: "The point to change. The first point is 0. Use -1 for all points.", type: "number", initialValue: "-1" },
    { id: "height", name: "Height", desc: "The thickness of the line at the point, in pixels. Use -1 to leave it unchanged.", type: "number", initialValue: "32" },
    { id: "imageWidth", name: "Image width", desc: "How much of the image to draw between this point and the next, in pixels. 0 repeats the image evenly; any other value stretches it to fit. Use -1 to leave it unchanged.", type: "number", initialValue: "-1" },
  ],
};

export const expose = true;

export default function (index, height, imageWidth) {
  const pointIndex = this._coercePointIndex(index);
  if (pointIndex !== -1) {
    this._setPointSize(pointIndex, imageWidth, height);
    return;
  }
  for (let i = 0; i < this._points.length; i++) {
    this._setPointSize(i, imageWidth, height);
  }
}
