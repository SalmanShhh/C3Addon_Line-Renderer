<img src="./src/icon.svg" width="100" /><br>
# Line Renderer
<i>Draw a Sprite or Tiled Background as a line, rope or beam along a path of points using mesh distortion, in 2D or 3D.</i> <br>
### Version 2.2.0.0

[<img src="https://placehold.co/200x50/4493f8/FFF?text=Download&font=montserrat" width="200"/>](https://github.com/SalmanShhh/C3Addon_Line-Renderer-2D/releases/download/salmanshh_line_renderer-2.2.0.0.c3addon/salmanshh_line_renderer-2.2.0.0.c3addon)
<br>
<sub> [See all releases](https://github.com/SalmanShhh/C3Addon_Line-Renderer-2D/releases) </sub> <br>

#### What's New in 2.2.0.0
- **Added:** - Pin point to object can now follow a bone or mesh of a 3D model, using the new Attach to options.
- **Added:** - New example project with 19 layouts. Eleven show one feature each: connecting objects, laser beam, shapes, drawing, trail, waves, ends and corners, repeating or stretching the image, moving with the object, and a 3D cable. Eight show game uses: lightning strike, grappling hook, fishing line, slingshot aim line, tower defence beam, snake enemy, physics rope, and a path you draw for balls to roll along.
- **Added:** - New 3D example project with 8 layouts: power lines, crane, roller coaster, flying trails, throwing over walls, tentacles, magic spiral and laser tower.
- **Changed:** - Existing projects keep working: no action, condition, expression, parameter or property was removed or renamed internally. Replaced ones are hidden from new events, but still run in projects that use them.
- **Changed:** - Set point size and Set size of all points are now one action, Set point size. Use point -1 for all points. Height comes first, and Width is now called Image width.
- **Changed:** - Set point to 3D model node is replaced by Pin point to object.
- **Changed:** - Is wave active (compare WaveMagnitude with 0 instead) and Compare co-ordinate space are hidden from new events.
- **Changed:** - Actions, conditions and expressions are grouped into five categories: Line, Points, Pin to objects, Wave and Advanced. The most used actions are highlighted.
- **Changed:** - Simpler names and descriptions. Properties: End caps is now Ends, Joins is Corners (Miter is Sharp, Bevel is Cut off), Cross-section points is Sides, Facing is 3D facing (Billboard is Face camera) and Auto-fit to line is Fit object to line. Actions: Set facing is Set 3D facing, Set co-ordinate space is Set point co-ordinates and Set auto-fit to line is Set fit object to line.
- **Changed:** - In new events, Add point and Insert point use the thickness of the object (Self.Height) by default instead of 32.
- **Fixed:** - Pause when off-screen no longer leaves a line stuck when its points, pinned objects or the camera bring it back into view.
- **Fixed:** - Set height (or Set size) now changes the thickness of the line when used before the line is first drawn, for example in On start of layout or right after Create object. It was ignored before. Points given their own size by an action keep it.
- **Fixed:** - A thickness changed with Set height is now kept after loading a savegame. Before, the next Set line, Set arc or Set bezier curve went back to the original thickness. Set height also works in On load complete. Savegames made with older versions still load.

<sub>[View full changelog](#changelog)</sub>

---
<b><u>Author:</u></b> SalmanShh <br>
<sub>Made using [CAW](https://marketplace.visualstudio.com/items?itemName=skymen.caw) </sub><br>

## Table of Contents
- [Usage](#usage)
- [Examples Files](#examples-files)
- [Properties](#properties)
- [Actions](#actions)
- [Conditions](#conditions)
- [Expressions](#expressions)
---
## Usage
To build the addon, run the following commands:

```
npm i
npm run build
```

To run the dev server, run

```
npm i
npm run dev
```

## Examples Files
| Images | Description | Download |
| --- | --- | --- |
| <img src="./examples/Line Renderer 3D Examples.png" width="100" /> | Line Renderer 3D Examples | [<img src="https://placehold.co/120x30/4493f8/FFF?text=Download&font=montserrat" width="120"/>](https://github.com/SalmanShhh/C3Addon_Line-Renderer-2D/raw/refs/heads/main/examples/Line%20Renderer%203D%20Examples.c3p) |
| <img src="./examples/Line Renderer Example project.png" width="100" /> | Line Renderer Example project | [<img src="https://placehold.co/120x30/4493f8/FFF?text=Download&font=montserrat" width="120"/>](https://github.com/SalmanShhh/C3Addon_Line-Renderer-2D/raw/refs/heads/main/examples/Line%20Renderer%20Example%20project.c3p) |
| <img src="./examples/Line Renderer Feature Examples.png" width="100" /> | Line Renderer Feature Examples | [<img src="https://placehold.co/120x30/4493f8/FFF?text=Download&font=montserrat" width="120"/>](https://github.com/SalmanShhh/C3Addon_Line-Renderer-2D/raw/refs/heads/main/examples/Line%20Renderer%20Feature%20Examples.c3p) |

---
## Properties
| Property Name | Description | Type |
| --- | --- | --- |
| Initial point count | The number of points the line starts with, spread evenly along the object. Actions can add more. | integer |
| Ends | The shape of both ends of the line. Round and Square extend past the end point by half the thickness; None stops at it. | combo |
| 3D facing | Which way a flat line faces in 3D. Leave as Flat for 2D. Face camera always turns to the 3D camera; Up vector stands the line perpendicular to an up direction. | combo |
| Fit object to line | Resize the object to match the line, so a Tiled Background repeats evenly along it. Leave enabled for most lines. | check |
| Corners | How corners between points are drawn. Simple is the fastest, but sharp corners look thinner. | combo |
| Sides | 2 is a flat line. 3 to 32 is a 3D tube with that many sides (corners are always Simple). | integer |
| Enabled | Whether the behavior is initially enabled. | check |


---
## Actions
| Action | Description | Params
| --- | --- | --- |
| Set fit object to line | Enable or disable resizing the object to match the line, which keeps a Tiled Background tiling evenly. Only used with layout co-ordinates. | State             *(combo)* <br> |
| Set point co-ordinates | Choose whether points are placed on the layout, or relative to the object so the line moves with it. | Co-ordinates             *(combo)* <br> |
| Set 3D facing | Set which way a flat line faces in 3D. Not needed in 2D. | Facing             *(combo)* <br>X             *(number)* <br>Y             *(number)* <br>Z             *(number)* <br> |
| Set performance | Set how much detail the line is drawn with. Raise the wave detail if a wave looks jagged. | Maximum points             *(number)* <br>Wave detail             *(number)* <br>Pause when off-screen             *(combo)* <br> |
| Set arc | Draw an arc or circle around a position. Replaces all existing points. | Center X             *(number)* <br>Center Y             *(number)* <br>Radius             *(number)* <br>Start angle             *(number)* <br>End angle             *(number)* <br>Segments             *(number)* <br> |
| Set bezier curve | Draw a curve between two positions, pulled towards two control points. Replaces all existing points. | Start X             *(number)* <br>Start Y             *(number)* <br>Control 1 X             *(number)* <br>Control 1 Y             *(number)* <br>Control 2 X             *(number)* <br>Control 2 Y             *(number)* <br>End X             *(number)* <br>End Y             *(number)* <br>Segments             *(number)* <br> |
| Set enabled | Enable or disable the line. While disabled, the object is drawn as normal. | State             *(combo)* <br> |
| Set line | Draw a straight line between two positions. Replaces all existing points. | Start X             *(number)* <br>Start Y             *(number)* <br>Start Z elevation             *(number)* <br>End X             *(number)* <br>End Y             *(number)* <br>End Z elevation             *(number)* <br> |
| Set line style | Set how the ends and corners of the line look, and whether it is a flat line or a 3D tube. | Ends             *(combo)* <br>Corners             *(combo)* <br>Sides             *(number)* <br> |
| Smooth line | Turn the line into a smooth curve through its current points. Run it once: each use adds more points. | Segments between points             *(number)* <br> |
| Pin points to objects | Draw the line through every picked instance of an object, in order. Replaces all existing points. | Object             *(object)* <br>Mode             *(combo)* <br> |
| Pin point to object | Attach a point to an object so it follows it. If the point does not exist yet, it is added. | Index             *(number)* <br>Object             *(object)* <br>Image point             *(any)* <br>Attach to             *(combo)* <br>Mode             *(combo)* <br> |
| Set point to 3D model node (old) | Deprecated: use Pin point to object with Attach to set to 3D model bone or mesh instead. Move a point to the position of a mesh or bone node of the first picked 3D model instance, including its Z elevation. | Index             *(number)* <br>Object             *(object)* <br>Node type             *(combo)* <br>Node name             *(string)* <br> |
| Unpin point | Stop a point following its object. The point stays where it is. | Index             *(number)* <br> |
| Add point | Add a point to the end of the line. | X             *(number)* <br>Y             *(number)* <br>Z elevation             *(number)* <br>Height             *(number)* <br> |
| Insert point | Insert a point anywhere in the line. Use 0 to add to the start. | Index             *(number)* <br>X             *(number)* <br>Y             *(number)* <br>Z elevation             *(number)* <br>Height             *(number)* <br> |
| Remove point | Remove a point. A line always keeps at least two points. | Index             *(number)* <br> |
| Set size of all points (old) | Deprecated: use Set point size with point -1 instead. Set the width (texture width per segment: 0 = automatic, a value fixes it) and height (line thickness) of every point. Use -1 to keep a value. | Width             *(number)* <br>Height             *(number)* <br> |
| Set point count | Set the number of points in the line, adding points at the end or removing points from the end. | Count             *(number)* <br> |
| Set point position | Move a point. If the point does not exist yet, it is added. | Index             *(number)* <br>X             *(number)* <br>Y             *(number)* <br>Z elevation             *(number)* <br> |
| Set point size (old) | Deprecated: use Set point size instead. Set a point's width (texture width of the segment starting at it: 0 = automatic, a value fixes it so the image stretches with the segment) and height (line thickness). Use -1 to keep a value. | Index             *(number)* <br>Width             *(number)* <br>Height             *(number)* <br> |
| Set point size | Set how thick the line is at one point, or at every point. | Index             *(number)* <br>Height             *(number)* <br>Image width             *(number)* <br> |
| Set wave | Make the line ripple, like the Sine behavior. | Magnitude             *(number)* <br>Wavelength             *(number)* <br>Period             *(number)* <br>Movement             *(combo)* <br>Wave             *(combo)* <br> |
| Set wave magnitude | Set how far the wave moves the line. Change it over time to fade a wave in or out. | Magnitude             *(number)* <br> |


---
## Conditions
| Condition | Description | Params
| --- | --- | --- |
| Compare co-ordinate space (old) | Deprecated: hidden from new events, but still works. True if the line uses the given co-ordinate space. | Co-ordinate space *(combo)* <br> |
| Is enabled | True if the line is currently enabled. |  |
| On line updated | Triggered after the line has been redrawn with new points or settings. |  |
| Is point pinned | True if the point is following an object. | Index *(number)* <br> |
| Compare point count | Compare the number of points in the line. | Comparison *(cmp)* <br>Count *(number)* <br> |
| On point count changed | Triggered when a point is added or removed. |  |
| Is wave active (old) | Deprecated: compare the WaveMagnitude expression with 0 instead. True if the wave magnitude is greater than 0. |  |


---
## Expressions
| Expression | Description | Return Type | Params
| --- | --- | --- | --- |
| LineLength | The length of the line, in pixels. | number |  | 
| TextureLength | How much of the image is drawn along the line, in pixels, including the ends. Close to LineLength unless some points have a fixed image width. | number |  | 
| PointCount | The number of points in the line. | number |  | 
| PointHeight | The thickness of the line at a point, in pixels. | number | Index *(number)* <br> | 
| PointWidth | How much of the image is drawn between a point and the next, in pixels. | number | Index *(number)* <br> | 
| PointX | The layout X co-ordinate of a point. | number | Index *(number)* <br> | 
| PointY | The layout Y co-ordinate of a point. | number | Index *(number)* <br> | 
| PointZ | The layout Z elevation of a point. | number | Index *(number)* <br> | 
| Wavelength | The length of one full wave along the line, in pixels. | number |  | 
| WaveMagnitude | How far the wave moves the line either side, in pixels. 0 if there is no wave. | number |  | 
| WavePeriod | The duration of one wave cycle, in seconds. | number |  | 


---
## Changelog

**2.2.0.0**
- **Added:** - Pin point to object can now follow a bone or mesh of a 3D model, using the new Attach to options.
- **Added:** - New example project with 19 layouts. Eleven show one feature each: connecting objects, laser beam, shapes, drawing, trail, waves, ends and corners, repeating or stretching the image, moving with the object, and a 3D cable. Eight show game uses: lightning strike, grappling hook, fishing line, slingshot aim line, tower defence beam, snake enemy, physics rope, and a path you draw for balls to roll along.
- **Added:** - New 3D example project with 8 layouts: power lines, crane, roller coaster, flying trails, throwing over walls, tentacles, magic spiral and laser tower.
- **Changed:** - Existing projects keep working: no action, condition, expression, parameter or property was removed or renamed internally. Replaced ones are hidden from new events, but still run in projects that use them.
- **Changed:** - Set point size and Set size of all points are now one action, Set point size. Use point -1 for all points. Height comes first, and Width is now called Image width.
- **Changed:** - Set point to 3D model node is replaced by Pin point to object.
- **Changed:** - Is wave active (compare WaveMagnitude with 0 instead) and Compare co-ordinate space are hidden from new events.
- **Changed:** - Actions, conditions and expressions are grouped into five categories: Line, Points, Pin to objects, Wave and Advanced. The most used actions are highlighted.
- **Changed:** - Simpler names and descriptions. Properties: End caps is now Ends, Joins is Corners (Miter is Sharp, Bevel is Cut off), Cross-section points is Sides, Facing is 3D facing (Billboard is Face camera) and Auto-fit to line is Fit object to line. Actions: Set facing is Set 3D facing, Set co-ordinate space is Set point co-ordinates and Set auto-fit to line is Set fit object to line.
- **Changed:** - In new events, Add point and Insert point use the thickness of the object (Self.Height) by default instead of 32.
- **Fixed:** - Pause when off-screen no longer leaves a line stuck when its points, pinned objects or the camera bring it back into view.
- **Fixed:** - Set height (or Set size) now changes the thickness of the line when used before the line is first drawn, for example in On start of layout or right after Create object. It was ignored before. Points given their own size by an action keep it.
- **Fixed:** - A thickness changed with Set height is now kept after loading a savegame. Before, the next Set line, Set arc or Set bezier curve went back to the original thickness. Set height also works in On load complete. Savegames made with older versions still load.

**2.1.0.1**
- **Changed:** - icon updated to reflect that its a behavior, following similar colour scheme I have for my behaviour addons.

**2.1.0.0**
- **Added:** - Pin point to object and Pin points to objects: points follow instances (or one of their image points, including 3D shape faces) every tick, with a Once mode for a one-off move. Unpin point (-1 for all) and Is point pinned.
- **Added:** - Setting or pinning a point past the end of the list grows the list, so per-IID loops work without setting the point count first.
- **Added:** - Per-point width and height: a point's height is the line thickness there and its width is the texture width of the segment starting at it (0 automatic, a value fixes it so the image stretches with the segment). Set point size, Set size of all points, PointHeight, PointWidth and TextureLength.
- **Added:** - With Auto-fit on, changing the object's height (editor, Set size, tween) scales the rope thickness to match.
- **Added:** - Wave shapes (sine, triangle, sawtooth, reverse sawtooth, square) and negative wave periods to reverse direction.
- **Added:** - Set line style (end caps, joins, cross-section points), Set facing (camera position or up vector) and Set performance (maximum drawn points, wave resolution, off-screen culling).
- **Changed:** - Texture handling is left entirely to the host object. Construct clamps mesh texture co-ordinates to the object's own box, so Auto-fit now sizes the object as the unrolled rope (texture length by thickness at the line's centre). A Tiled Background tiles at its own image scale and scrolls with its own Set image offset; a Sprite stretches its frame. The Texture scroll speed property and actions were removed in favour of the host's image offset.
- **Changed:** - Defaults are now Absolute co-ordinate space with Auto-fit on, so a pinned rope resizes its object to cover the line out of the box; the initial ribbon is placed on the object in layout co-ordinates.
- **Changed:** - Properties Bar reduced to Initial point count, End caps, Facing, Auto-fit to line, Joins, Cross-section points and Enabled (always last). Co-ordinate space and the wave are runtime-only actions.
- **Changed:** - Distortion is now the Wave, described like the Sine behavior: Set wave takes magnitude in pixels, wavelength in pixels, period in seconds, movement (horizontal, vertical, both, across the line, Z elevation) and shape; Set wave magnitude animates it. Replaces the distortion amplitude, frequency, speed, axis and resolution ACEs.
- **Changed:** - ACE set consolidated to 23 actions, 7 conditions and 11 expressions: Add point, Insert point, Set point position and Set line take a Z elevation (the 3D variants are gone); Pin point to object absorbs Set point to object and Set point to image point; Pin points to objects absorbs Set points from objects; Set point size replaces the width, height, texture and rest-length actions; Set line between objects, Clear points, Fit object to line, the per-setting appearance and performance actions, Point exists, Is culled and the derived state expressions were removed.
- **Changed:** - Point width parameters are now heights (full line thickness, like the object height) instead of half-widths.
- **Fixed:** - Host set-up no longer depends on the _postCreate hook (falls back to the first tick), an action run before the first tick is no longer overwritten by the default ribbon, and mesh API errors are reported to the console once instead of being swallowed.
- **Fixed:** - Tiled Background textures no longer stretch their last pixel column past the object's own repeat count.

**2.0.0.0**
- **Added:** - Enabled property, Set enabled action and Is enabled condition.
- **Added:** - Co-ordinate space and Distortion resolution are now editor properties.
- **Added:** - Auto-fit to line property, Set auto-fit to line action and Fit object to line action.
- **Added:** - Joins property and Set joins action: Simple, Miter (with limit and bevel fallback), Bevel and Round corners. End caps are None, Square or Round. EndCapStyle and JoinStyle expressions.
- **Added:** - 3D, following the Trail Renderer approach: Cross-section points property and action (3 or more points draw a tube), Add point with Z elevation, Set point to image point (including 3D shape faces), Set point to 3D model node, Set billboard camera (automatic or manual) and Set up vector actions, CrossSection expression. Absolute co-ordinate space now uses layout Z elevation; object-following actions read Z elevation and convert into the current space. Auto-fit also lowers the object's Z elevation to the lowest point and clears 3D rotation.
- **Added:** - Compare point count and Compare co-ordinate space conditions.
- **Changed:** - Reworked from a world plugin into a behavior for Sprite and Tiled Background objects.
- **Changed:** - The line is drawn by driving the object's mesh distortion, so the object's image, animation frames, opacity, color, blend mode, effects and collisions apply directly.
- **Changed:** - Addon id changed to salmanshh_line_renderer (installs alongside the old plugin; projects must be re-wired).
- **Changed:** - Removed editor preview, blend mode, sampling mode, debug points and per-point color features: the object provides appearance, and Construct meshes have no per-vertex color.
- **Changed:** - Removed the Texture tile length and Default width properties and actions: texture mapping and tile density come from the object (Tiled Backgrounds tile at their image size times Image scale, Sprites stretch their frame), and path actions use half the object's height as the line width.
- **Changed:** - ACE names, display text, parameters and property text follow Construct conventions (Set {my} ... to, Z elevation, co-ordinates, texture scrolling, off-screen culling, Compare point count).
- **Changed:** - Migration: replace each Line Renderer 2D object with a Tiled Background (or Sprite) carrying the Line Renderer behavior, paint the line image on that object, and re-add the point and path actions under the behavior.
- **Fixed:** - The stroke sampler and Smooth line skipped every interior point, so lines cut corners; every point is now passed through exactly.
- **Fixed:** - Removed the leftover sample ACEs that shipped in the plugin build.

**1.1.0.0**

**1.0.0.1**

**1.0.0.0**

**0.0.0.0**
- **Added:** Initial release.
