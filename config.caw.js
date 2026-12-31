import {
  ADDON_CATEGORY,
  ADDON_TYPE,
  PLUGIN_TYPE,
  PROPERTY_TYPE,
} from "./template/enums.js";
import _version from "./version.js";
export const addonType = ADDON_TYPE.BEHAVIOR;
// `type` is ignored for behaviors but required by the config schema.
export const type = PLUGIN_TYPE.WORLD;
export const id = "salmanshh_line_renderer";
export const name = "Line Renderer";
export const version = _version;
export const minConstructVersion = undefined;
export const author = "SalmanShh";
export const website = "https://www.construct.net";
export const documentation = "https://www.construct.net";
export const description =
  "Draw a Sprite or Tiled Background as a line, rope or beam along a path of points using mesh distortion, in 2D or 3D.";
export const category = ADDON_CATEGORY.GENERAL;

export const hasDomside = false;
export const files = {
  extensionScript: {
    enabled: false, // set to false to disable the extension script
    watch: true, // set to true to enable live reload on changes during development
    targets: ["x86", "x64"],
    // you don't need to change this, the build step will rename the dll for you. Only change this if you change the name of the dll exported by Visual Studio
    name: "MyExtension",
  },
  fileDependencies: [],
  remoteFileDependencies: [
    // {
    //   src: "https://example.com/api.js", // Must use https:// or same-protocol // URLs. http:// is not allowed.
    //   type: "" // Optional: "" or "module". Empty string or omit for classic script.
    // }
  ],
  cordovaPluginReferences: [],
  cordovaResourceFiles: [],
};

// Folder ids -> category names shown in the Construct event editor. Projects
// store ACE ids, not categories, so ACEs can move between folders freely.
export const aceCategories = {
  Line: "Line",
  Points: "Points",
  Pin: "Pin to objects",
  Wave: "Wave",
  Advanced: "Advanced",
};

export const info = {
  // icon: "icon.svg",
  Set: {
    // COMMON to all
    CanBeBundled: true,
    IsDeprecated: false,
    GooglePlayServicesEnabled: false,

    // BEHAVIOR only. The behavior owns the host object's mesh, so two copies on
    // one object would fight over it.
    IsOnlyOneAllowed: true,
  },
  // PLUGIN only (unused for behaviors, but required by the config schema)
  AddCommonACEs: {
    Position: false,
    SceneGraph: false,
    Size: false,
    Angle: false,
    Appearance: false,
    ZOrder: false,
  },
};

// COMPATIBILITY: the addon is live. Never rename a property/ACE/param/combo item
// id, and only append combo items. Names and descriptions are free to change.
// NOTE: the runtime reads these by index in src/runtime/instance.js
// (_getInitProperties()). Keep the order in sync when adding/removing entries.
// "Enabled" must always stay LAST, like the built-in behaviors.
// Anything the host object already defines (image, texture tiling and
// scrolling via its own image scale/offset, line thickness, opacity, color,
// blend mode, effects) is deliberately not a property.
// Co-ordinate space (absolute by default) and the wave are runtime-only: set
// them with actions so a new user is not confronted with them.
export const properties = [
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "initialPointCount",
    options: {
      initialValue: 2,
      interpolatable: false,
      minValue: 2,
    },
    name: "Initial point count",
    desc: "The number of points the line starts with, spread evenly along the object. Actions can add more.",
  },
  {
    type: PROPERTY_TYPE.COMBO,
    id: "endCapStyle",
    options: {
      initialValue: "round",
      interpolatable: false,
      items: [
        { round: "Round" },
        { flat: "None" },
        { square: "Square" },
      ],
    },
    name: "Ends",
    desc: "The shape of both ends of the line. Round and Square extend past the end point by half the thickness; None stops at it.",
  },
  {
    type: PROPERTY_TYPE.COMBO,
    id: "ribbonFacing",
    options: {
      initialValue: "flat",
      interpolatable: false,
      items: [
        { flat: "Flat" },
        { billboard: "Face camera" },
        { up_vector: "Up vector" },
      ],
    },
    name: "3D facing",
    desc: "Which way a flat line faces in 3D. Leave as Flat for 2D. Face camera always turns to the 3D camera; Up vector stands the line perpendicular to an up direction.",
  },
  {
    type: PROPERTY_TYPE.CHECK,
    id: "autoFit",
    options: {
      initialValue: true,
      interpolatable: false,
    },
    name: "Fit object to line",
    desc: "Resize the object to match the line, so a Tiled Background repeats evenly along it. Leave enabled for most lines.",
  },
  {
    type: PROPERTY_TYPE.COMBO,
    id: "joinStyle",
    options: {
      initialValue: "round",
      interpolatable: false,
      items: [
        { simple: "Simple" },
        { miter: "Sharp" },
        { bevel: "Cut off" },
        { round: "Round" },
      ],
    },
    name: "Corners",
    desc: "How corners between points are drawn. Simple is the fastest, but sharp corners look thinner.",
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "crossSection",
    options: {
      initialValue: 2,
      interpolatable: false,
      minValue: 2,
      maxValue: 32,
    },
    name: "Sides",
    desc: "2 is a flat line. 3 to 32 is a 3D tube with that many sides (corners are always Simple).",
  },
  {
    type: PROPERTY_TYPE.CHECK,
    id: "enabled",
    options: {
      initialValue: true,
      interpolatable: false,
    },
    name: "Enabled",
    desc: "Whether the behavior is initially enabled.",
  },
];
