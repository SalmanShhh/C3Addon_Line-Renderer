export const config = {
  listName: "Pin points to objects",
  highlight: true,
  displayText: "Pin {my} points to every {0} ({1})",
  description: "Draw the line through every picked instance of an object, in order. Replaces all existing points.",
  params: [
    { id: "object", name: "Object", desc: "The object to draw the line through. At least two instances must be picked.", type: "object" },
    {
      id: "mode", name: "Mode", desc: "Follow keeps the points on the instances as they move. Move once only places the points now.",
      type: "combo", initialValue: "pinned",
      items: [{ pinned: "Follow" }, { once: "Move once" }],
    },
  ],
};

export const expose = true;

export default function (object, mode) {
  const instances = this._getPickedInstances(object);
  if (instances.length < 2) {
    return;
  }
  const points = instances.map((instance) => {
    const position = this._instanceToPointSpace(instance);
    return this._newPoint(position.x, position.y, this._defaultWidth, position.z);
  });
  const once = mode === 1 || mode === "once";
  const uids = once ? null : instances.map((instance) => this._getInstanceUid(instance));
  this._replacePoints(points, true, uids);
}
