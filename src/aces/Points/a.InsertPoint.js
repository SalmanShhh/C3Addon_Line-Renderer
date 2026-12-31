export const config = {
  listName: "Insert point",
  displayText: "Insert {my} point {0} at ({1}, {2}, {3}) with height {4}",
  description: "Insert a point anywhere in the line. Use 0 to add to the start.",
  params: [
    { id: "index", name: "Index", desc: "Where to insert the point. The first point is 0; later points move up by one.", type: "number", initialValue: "0" },
    { id: "x", name: "X", desc: "The X co-ordinate of the point.", type: "number", initialValue: "0" },
    { id: "y", name: "Y", desc: "The Y co-ordinate of the point.", type: "number", initialValue: "0" },
    { id: "z", name: "Z elevation", desc: "The Z elevation of the point. Leave at 0 for 2D.", type: "number", initialValue: "0" },
    { id: "height", name: "Height", desc: "The thickness of the line at this point, in pixels.", type: "number", initialValue: "Self.Height" },
  ],
};

export const expose = true;

export default function (index, x, y, z, height) {
  this._insertPointAt(Math.floor(+index || 0), this._newPoint(x, y, Math.max(0, +height || 0) * 0.5, z));
}
