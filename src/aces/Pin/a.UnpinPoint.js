export const config = {
  listName: "Unpin point",
  displayText: "Unpin {my} point {0}",
  description: "Stop a point following its object. The point stays where it is.",
  params: [{ id: "index", name: "Index", desc: "The point to unpin. The first point is 0. Use -1 for all points.", type: "number", initialValue: "0" }],
};

export const expose = true;

export default function (index) {
  const pointIndex = this._coercePointIndex(index);
  if (pointIndex < 0) {
    this._unpinAllPoints();
  } else {
    this._unpinPoint(pointIndex);
  }
}
