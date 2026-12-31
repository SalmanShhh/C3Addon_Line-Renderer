export const config = {
  listName: "Set 3D facing",
  displayText: "Set {my} 3D facing to {0} ({1}, {2}, {3})",
  description: "Set which way a flat line faces in 3D. Not needed in 2D.",
  params: [
    { id: "facing", name: "Facing", desc: "Flat lies on the layout. Face camera always turns to the 3D camera. Up vector stands perpendicular to a direction you choose.", type: "combo", initialValue: "flat", items: [{ flat: "Flat" }, { billboard: "Face camera" }, { up_vector: "Up vector" }] },
    { id: "x", name: "X", desc: "For Up vector, the X of the up direction. For Face camera, leave X, Y and Z at 0 to use the 3D Camera object, or enter a camera position.", type: "number", initialValue: "0" },
    { id: "y", name: "Y", desc: "The Y of the up direction or camera position.", type: "number", initialValue: "0" },
    { id: "z", name: "Z", desc: "The Z of the up direction or camera position.", type: "number", initialValue: "0" },
  ],
};

export const expose = true;

export default function (facing, x, y, z) {
  this._setRibbonFacing(facing);
  const fx = +x || 0;
  const fy = +y || 0;
  const fz = +z || 0;
  if (this._ribbonFacing === "billboard") {
    const automatic = fx === 0 && fy === 0 && fz === 0;
    this._setBillboardCamera(automatic ? 0 : 1, fx, fy, fz);
  } else if (this._ribbonFacing === "up_vector") {
    this._setUpVector(fx, fy, fz === 0 && fx === 0 && fy === 0 ? 1 : fz);
  }
}
