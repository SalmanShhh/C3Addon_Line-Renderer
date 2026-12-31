export const config = {
  listName: "Set fit object to line",
  displayText: "Set {my} fit object to line {0}",
  description: "Enable or disable resizing the object to match the line, which keeps a Tiled Background tiling evenly. Only used with layout co-ordinates.",
  params: [{ id: "state", name: "State", desc: "Whether the object is resized to match the line.", type: "combo", initialValue: "enabled", items: [{ disabled: "Disabled" }, { enabled: "Enabled" }] }],
};

export const expose = true;

export default function (state) {
  this._autoFit = state === 1 || state === "enabled" || state === true;
  this._markMeshDirty();
}
