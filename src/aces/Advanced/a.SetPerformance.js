export const config = {
  listName: "Set performance",
  displayText: "Set {my} performance to {0} maximum points, wave detail {1}, pause when off-screen {2}",
  description: "Set how much detail the line is drawn with. Raise the wave detail if a wave looks jagged.",
  params: [
    { id: "maxPoints", name: "Maximum points", desc: "The most points to draw the line with, or 0 for no limit.", type: "number", initialValue: "0" },
    { id: "waveResolution", name: "Wave detail", desc: "How many steps to draw between each pair of points. 1 is the fastest; use more for a smooth wave.", type: "number", initialValue: "1" },
    { id: "culling", name: "Pause when off-screen", desc: "Stop updating the line while it is off-screen.", type: "combo", initialValue: "disabled", items: [{ disabled: "Disabled" }, { enabled: "Enabled" }] },
  ],
};

export const expose = true;

export default function (maxPoints, waveResolution, culling) {
  this._renderLOD = Math.max(0, Math.floor(+maxPoints || 0));
  this._distortResolution = Math.max(1, Math.floor(+waveResolution || 1));
  this._frustumCullingEnabled = culling === 1 || culling === "enabled" || culling === true;
  this._markMeshDirty();
}
