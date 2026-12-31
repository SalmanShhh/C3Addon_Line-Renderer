export const config = {
  listName: "Is point pinned",
  displayText: "{my} point {0} is pinned",
  description: "True if the point is following an object.",
  params: [{ id: "index", name: "Index", desc: "The point to check. The first point is 0.", type: "number", initialValue: "0" }],
};

export const expose = true;

export default function (index) {
  return this._isPointPinned(this._coercePointIndex(index));
}
