export const config = {
  listName: "Remove point",
  displayText: "Remove {my} point {0}",
  description: "Remove a point. A line always keeps at least two points.",
  params: [{ id: "index", name: "Index", desc: "The point to remove. The first point is 0.", type: "number", initialValue: "0" }],
};

export const expose = true;

export default function (index) {
  this._removePointAt(this._coercePointIndex(index));
}
