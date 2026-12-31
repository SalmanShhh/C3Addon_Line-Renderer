export const config = {
  listName: "Pin point to object",
  highlight: true,
  displayText: "Pin {my} point {0} to {1} ({3} {2}, {4})",
  description: "Attach a point to an object so it follows it. If the point does not exist yet, it is added.",
  params: [
    { id: "index", name: "Index", desc: "The point to pin. The first point is 0.", type: "number", initialValue: "0" },
    { id: "object", name: "Object", desc: "The object to pin the point to.", type: "object" },
    { id: "imagePoint", name: "Image point", desc: "The image point name or number, where 0 is the origin. For a 3D model, the bone or mesh name.", type: "any", initialValue: "0" },
    {
      id: "face", name: "Attach to", desc: "Leave as Image point for most objects. The other options are for 3D shapes and 3D models.",
      type: "combo", initialValue: "none",
      // Saved projects store these ids and scripts pass the index: only append.
      items: [
        { none: "Image point" }, { back: "Back face image point" }, { front: "Front face image point" }, { left: "Left face image point" },
        { right: "Right face image point" }, { top: "Top face image point" }, { bottom: "Bottom face image point" },
        { bone: "3D model bone" }, { mesh: "3D model mesh" },
      ],
    },
    {
      id: "mode", name: "Mode", desc: "Follow keeps the point on the object as it moves. Move once only places the point now.",
      type: "combo", initialValue: "pinned",
      items: [{ pinned: "Follow" }, { once: "Move once" }],
    },
  ],
};

export const expose = true;

const FACES = ["none", "back", "front", "left", "right", "top", "bottom", "bone", "mesh"];

export default function (index, object, imagePoint, face, mode) {
  const pointIndex = this._coercePointIndex(index);
  const target = this._getFirstPickedInstance(object);
  if (!target) {
    return;
  }
  const faceKey = typeof face === "number" ? FACES[face] ?? "none" : String(face ?? "none");
  const once = mode === 1 || mode === "once";
  if (once) {
    const [x, y, z] = this._getAttachPosition(target, { face: faceKey, name: imagePoint });
    this._setPointToLayout(pointIndex, x, y, z);
    this._unpinPoint(pointIndex);
    return;
  }
  this._pinPoint(pointIndex, target, { face: faceKey, name: imagePoint });
}
