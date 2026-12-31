import { COORD_SPACE_KEYS } from "../../shared/meshstrokeShared.js";

export const config = {
  listName: "Set point co-ordinates",
  displayText: "Set {my} point co-ordinates to {0}",
  description: "Choose whether points are placed on the layout, or relative to the object so the line moves with it.",
  params: [
    { id: "space", name: "Co-ordinates", desc: "Layout is the default. Relative to object makes the line move, rotate and resize with the object.", type: "combo", initialValue: "absolute", items: [{ absolute: "Layout" }, { relative: "Relative to object" }] },
  ],
};

export const expose = true;

export default function (space) {
  this._coordSpace = COORD_SPACE_KEYS[space] ?? COORD_SPACE_KEYS[0];
  this._markMeshDirty();
}
