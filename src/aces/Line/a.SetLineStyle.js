import { END_CAP_KEYS, JOIN_STYLE_KEYS } from "../../shared/meshstrokeShared.js";

export const config = {
  listName: "Set line style",
  displayText: "Set {my} line style to {0} ends, {1} corners, {2} sides",
  description: "Set how the ends and corners of the line look, and whether it is a flat line or a 3D tube.",
  params: [
    { id: "caps", name: "Ends", desc: "The shape of both ends. Round and Square extend past the end point by half the thickness; None stops at it.", type: "combo", initialValue: "round", items: [{ round: "Round" }, { flat: "None" }, { square: "Square" }] },
    { id: "joins", name: "Corners", desc: "How corners between points are drawn. Simple is the fastest, but sharp corners look thinner.", type: "combo", initialValue: "round", items: [{ simple: "Simple" }, { miter: "Sharp" }, { bevel: "Cut off" }, { round: "Round" }] },
    { id: "crossSection", name: "Sides", desc: "2 is a flat line. 3 to 32 is a 3D tube with that many sides.", type: "number", initialValue: "2" },
  ],
};

export const expose = true;

export default function (caps, joins, crossSection) {
  this._endCapStyle = END_CAP_KEYS[caps] ?? END_CAP_KEYS[0];
  this._setJoinStyle(joins);
  this._setCrossSection(crossSection);
  this._markMeshDirty();
}
