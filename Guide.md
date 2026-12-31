# Line Renderer Guide

Line Renderer is a Construct 3 **behavior** for **Sprite** and **Tiled Background** objects. Add it to an object and that object becomes a line you control with events: a rope, laser, trail, river, cable, aim line or UI connector. You give it a list of **points**, and it bends the object's own image along them. It replaces the usual trick of lining up dozens of rotated sprites, so you get one object per line, no visible seams, and an object that still works with animations, effects, opacity, layers and collisions as normal.

> **Coming from version 2.0 or 2.1?** Existing projects open and run without changes. Some actions have clearer names, and five older ones are hidden from the action picker because a newer one does the same job. See [Old Names](#24-old-names).
>
> **Coming from version 1?** Version 1 was a separate object called "Line Renderer 2D" and is not converted automatically. Replace each one with a Tiled Background or Sprite that has the Line Renderer behavior, then add the point events again.

## Table of Contents

1. [Scenarios Where This Addon Excels](#1-scenarios-where-this-addon-excels)
2. [Core Concepts](#2-core-concepts)
3. [Project Setup](#3-project-setup)
4. [Behavior Properties](#4-behavior-properties)
5. [Managing Points](#5-managing-points)
6. [Drawing Ready-Made Shapes](#6-drawing-ready-made-shapes)
7. [Pinning Points to Objects](#7-pinning-points-to-objects)
8. [Point Co-ordinates and Fit Object to Line](#8-point-co-ordinates-and-fit-object-to-line)
9. [Repeating, Stretching and Scrolling the Image](#9-repeating-stretching-and-scrolling-the-image)
10. [Ends, Corners and Waves](#10-ends-corners-and-waves)
11. [Lines in 3D](#11-lines-in-3d)
12. [Performance](#12-performance)
13. [Actions Reference](#13-actions-reference)
14. [Conditions Reference](#14-conditions-reference)
15. [Expressions Reference](#15-expressions-reference)
16. [Triggers Reference](#16-triggers-reference)
17. [System Use Cases](#17-system-use-cases)
18. [Game Use Cases](#18-game-use-cases)
19. [C3 Debugger](#19-c3-debugger)
20. [Scripting (C3 Script / JavaScript)](#20-scripting-c3-script--javascript)
21. [Saving and Loading](#21-saving-and-loading)
22. [Feature Deep-Dive: How the Mesh Works](#22-feature-deep-dive-how-the-mesh-works)
23. [Tips and Common Mistakes](#23-tips-and-common-mistakes)
24. [Old Names](#24-old-names)

## 1. Scenarios Where This Addon Excels

- **Ropes and cables between moving objects**: Pin each end to an object once, and the line follows by itself.
- **Lasers and energy beams**: One glowing image stretches from the gun to the target, with a scrolling pattern and an optional ripple.
- **Trails behind fast things**: Add a point at the front, remove one at the back, and taper the thickness towards the tail.
- **Aim lines and path previews**: Show where a shot will land or where a unit will walk with a dotted line.
- **Rivers, roads and conveyor belts**: Repeat an image evenly along a smooth curve and scroll it to show movement.
- **Connectors in menus and maps**: Link skill tree nodes, map locations or draggable panels with lines and curves.
- **Living shapes**: Tentacles, snakes, vines and lightning are a line whose points you move a little every tick.

### Example projects

Open `examples/Line Renderer Feature Examples.c3p` in Construct to try the features. Each layout shows one idea with a few commented events. Use the arrow buttons to move between layouts.

| Layout | Shows |
|---|---|
| 1. Connect two objects | Pin point to object |
| 2. Connect many objects | Pin points to objects, Unpin point |
| 3. Laser beam | Set line, scrolling the image |
| 4. Ready-made shapes | Set line, Set arc, Set bezier curve, Smooth line |
| 5. Draw with the mouse | Add point, LineLength |
| 6. Trail with a thin tail | Insert point, Remove point, Set point size |
| 7. Waves | Set wave, Set wave magnitude |
| 8. Ends and corners | The Ends and Corners properties |
| 9. Repeat or stretch the image | Set point size with an image width |
| 10. Move with the object | Set point co-ordinates |
| 11. 3D cable | The Sides property and Z elevation |
| 12. Lightning strike | Random point positions, a different thickness at every point, fading out |
| 13. Grappling hook | Pinning on demand, hiding the rope |
| 14. Fishing line | A curve that sags when it is loose |
| 15. Slingshot aim line | An aim preview, and moving a shot along a line |
| 16. Tower defence beam | A wavy beam to the nearest enemy |
| 17. Snake enemy | A body that follows its head |
| 18. Physics rope | Pinning a line to objects joined with the Physics behavior |
| 19. Ball path | Drawing a path that Physics balls roll along, and changing it while they roll |

For 3D games, open `examples/Line Renderer 3D Examples.c3p`. It has 25 events, so you can edit it in the free edition without an account.

| 3D layout | Shows |
|---|---|
| 1. Power lines | Tubes that hang between pylons and sway in the wind |
| 2. Crane | Pinning ropes to the faces and corners of 3D shapes |
| 3. Roller coaster | Rails, sleepers that climb with the track, and carts that ride along the line |
| 4. Flying trails | Trails that always face the camera |
| 5. Throw over walls | A dotted aim curve in 3D whose dots stay round, and moving a bomb along it |
| 6. Kraken tentacles | Tubes that sway and get thinner |
| 7. Magic spiral | A line that winds around an object |
| 8. Laser tower | A laser to the nearest drone in 3D |

## 2. Core Concepts

### The problem this addon solves

A Sprite or Tiled Background is always a rectangle. To fake a rope, you would normally create many short pieces, then rotate and position each one every tick. That uses many objects, shows gaps at the bends, and makes simple changes such as thickness or opacity slow to do. Line Renderer keeps **one object per line** and bends its image to follow your points.

### Key design decisions

- **The object provides the look.** Image, animation, opacity, color, blend mode, effects and Z order all come from the object. The behavior only changes its shape.
- **You decide where the points go.** The behavior draws lines. It does not simulate rope physics. Use Physics objects, Tween or your own math to move things, and let the line follow.
- **Points use layout co-ordinates.** The X and Y of a point mean the same as the X and Y of any object, so you can type `Player.X` directly.
- **The object is resized to fit its line.** By default the behavior moves and resizes the object, so don't use the position of the line object for your own logic. Read the points instead.
- **One Line Renderer per object.** Two would fight over the same shape, so Construct only allows one.
- **Wrong indexes are safe.** An index below 0 is ignored. Setting or pinning a point past the end adds the missing points.

### Key concepts at a glance

| Concept | Meaning |
|---|---|
| **Point** | A position the line passes through. The first point is number 0. A line always has at least two. |
| **Height** | The thickness of the line at a point, in pixels, like the height of a Tiled Background. |
| **Image width** | How much of the image is drawn between a point and the next one, in pixels. It is automatic unless you set it. |
| **Pinned point** | A point that follows an object by itself, with no Every tick event. |
| **Ends and corners** | How the line looks at its two ends, and where it bends. |
| **Wave** | A ripple along the line, described with the same words as the Sine behavior. |

### How to read the event examples

The examples use this shorthand. `Rope`, `Beam` and similar names are Tiled Background objects with the behavior, and the behavior has its default name, `LineRenderer`.

```
Event: Object -> Condition name -> parameter, parameter
  Condition: another condition in the same event
  Action: Object: Action name -> parameter, parameter
  // a note
  Event: an indented event is a sub-event
```

A few actions of other objects have extra parameters that are left out here. Keep Construct's default for those.

## 3. Project Setup

1. Install `salmanshh_line_renderer-2.2.0.0.c3addon` in the Addon Manager and restart Construct.
2. Add a **Tiled Background** to your layout and draw a short piece of rope as its image, 16 pixels high. The image repeats along the line.
3. Set the height of the object to 16 as well. This is the thickness of the line. Keep the image and the object the same height, so the image fills the line exactly.
4. Add the **Line Renderer** behavior to it, and name the object `Rope`.
5. Add two sprites called `BallA` and `BallB`. Give them the Drag & Drop behavior so you can move them.
6. Add this event and preview:

```
Event: System -> On start of layout
  Action: Rope: Pin point to object -> 0, BallA, 0, Image point, Follow
  Action: Rope: Pin point to object -> 1, BallB, 0, Image point, Follow
  // a new line has two points: 0 is the start and 1 is the end
```

Drag the balls: the rope stays attached. The Layout View always shows the plain object, because a behavior cannot draw in the editor. The line only appears in the preview.

### Sprite or Tiled Background?

| Use a | When you want |
|---|---|
| **Tiled Background** | An image that repeats or scrolls along the line: ropes, beams, rivers, dotted lines. This is the best choice most of the time. |
| **Sprite** | One image stretched once along the whole line, or an animated line: a sword slash, a painted tentacle, an animated bolt. |

## 4. Behavior Properties

| Property | Type | Default | Description |
|---|---|---|---|
| Initial point count | Integer | 2 | How many points the line starts with, spread evenly along the object. Actions can add more. |
| Ends | Combo | Round | The shape of both ends: Round, None or Square. Round and Square extend past the end point by half the thickness. |
| 3D facing | Combo | Flat | Which way a flat line faces in 3D: Flat, Face camera or Up vector. Leave as Flat for 2D. |
| Fit object to line | Check | Enabled | Resizes the object to match the line, so a Tiled Background repeats evenly along it. Leave enabled for most lines. |
| Corners | Combo | Round | How bends are drawn: Simple, Sharp, Cut off or Round. |
| Sides | Integer | 2 | 2 is a flat line. 3 to 32 is a 3D tube with that many sides. |
| Enabled | Check | Enabled | Whether the line is drawn when the object is created. When disabled, the object shows its plain image. |

Some things you may expect here come from the object instead: the **thickness** is the object's height, and the **image scale, scrolling, color and opacity** are the object's own settings. The wave and the point co-ordinates are set with actions.

You can change most properties later:

```
Event: Keyboard -> On key pressed -> S
  Action: Rope: Set line style -> Square, Sharp, 2
  // the same as Ends, Corners and Sides in the Properties Bar
```

## 5. Managing Points

Use the point actions when you build a line piece by piece, such as a trail or a drawing. Use the [shape actions](#6-drawing-ready-made-shapes) when a ready-made shape will do.

### Adding and moving points

**Set point position** moves a point, and adds it if it doesn't exist yet. That makes loops short:

```
Event: System -> On start of layout
  Condition: System -> For -> "Point", 0, 5
  Action: Rope: Set point position -> loopindex, 100 + loopindex * 60, 200 + (loopindex % 2) * 80, 0
  // a zigzag with 6 points
```

**Add point** adds to the end. **Insert point** adds anywhere, and index 0 adds to the start:

```
Event: Mouse -> On click -> Left, Clicked
  Action: Rope: Add point -> Mouse.X, Mouse.Y, 0, Self.Height
  // Self.Height keeps the thickness of the object
```

### Changing the thickness

**Set point size** sets the height (thickness) of one point, or of every point with index -1. The line blends from one point's height to the next, so different heights make a taper:

```
Event: System -> On start of layout
  Action: Tail: Set line -> 100, 200, 0, 400, 200, 0
  Action: Tail: Set point size -> 0, 40, -1
  Action: Tail: Set point size -> 1, 0, -1
  // 40 pixels thick at the start, a sharp tip at the end
```

You can also change the thickness of the whole line with the object's own height. Every point scales with it, so a taper keeps its shape:

```
Event: Keyboard -> On key pressed -> T
  Action: Rope: Set height -> 32
```

This also works in On start of layout, before the line has been drawn. There, points that already got their own size from an action keep it.

### Removing points

```
Event: Rope -> Compare point count -> Greater than, 20
  Action: Rope: Remove point -> 0
  // keeps only the newest 20 points when you add at the end
```

### Things to know

- **A line keeps at least two points.** Remove point does nothing when only two are left. Hide the object with Set visible instead.
- **Set point count adds its new points at (0, 0).** Position them straight after, or use Set point position, which adds missing points on top of the last point.
- **Avoid two points in the same place.** The line cannot know which way to face there, so an end or corner may look wrong for a moment.

## 6. Drawing Ready-Made Shapes

These actions draw a whole shape at once. Each one **replaces every point** in the line.

| Action | Good for |
|---|---|
| **Set line** | Lasers, tethers, health bars: anything straight. |
| **Set arc** | Radar sweeps, cooldown rings, circles (0 to 360 degrees). |
| **Set bezier curve** | Hanging ropes and curved connectors. |
| **Smooth line** | Turning a few rough points into a smooth curve. |

```
Event: System -> Every tick
  Action: Beam: Set line -> Turret.X, Turret.Y, 0, Mouse.X, Mouse.Y, 0
```

```
Event: System -> Every tick
  Action: Link: Set bezier curve -> NodeA.X, NodeA.Y, NodeA.X + 120, NodeA.Y, NodeB.X - 120, NodeB.Y, NodeB.X, NodeB.Y, 16
  // leaves NodeA to the right and arrives at NodeB from the left
```

```
Event: System -> On start of layout
  Action: River: Pin points to objects -> RiverMarker, Move once
  Action: River: Smooth line -> 8
  // a smooth river through markers you place in the Layout View
```

### Things to know

- **Shapes use the object's thickness, not your point sizes.** Set line, Set arc and Set bezier curve go back to the object's height as it was created (or as you last changed it with Set height). If you use a taper, run Set point size after the shape action, or move existing points with Set point position instead.
- **Shapes remove pins.** The new points are not attached to anything.
- **Run Smooth line once.** It adds points every time, so an Every tick event would keep growing the line. If the points move, rebuild the rough points first, then smooth them.
- **Smooth line keeps tapers and Z elevation**, but clears pins and fixed image widths.

## 7. Pinning Points to Objects

A **pinned point** follows an object every tick by itself. This is the easiest way to connect things.

### One point at a time

**Pin point to object** attaches one point. Use an **image point** to attach it somewhere other than the origin:

```
Event: System -> On start of layout
  Action: Leash: Pin point to object -> 0, Player, "hand", Image point, Follow
  Action: Leash: Pin point to object -> 1, Dog, "collar", Image point, Follow
```

**Attach to** stays on Image point for normal objects. The other options are for 3D shapes and 3D models, covered in [Lines in 3D](#11-lines-in-3d).

### A whole chain at once

**Pin points to objects** draws the line through every picked instance, in the order they were created:

```
Event: System -> On start of layout
  Action: Rope: Pin points to objects -> ChainLink, Follow
```

### Letting go

**Unpin point** leaves the point where it is. **Is point pinned** checks whether it still follows something:

```
Event: Keyboard -> On key pressed -> Space
  Condition: Leash -> Is point pinned -> 1
  Action: Leash: Unpin point -> 1
  // use -1 to unpin every point
```

### Things to know

- **Follow or Move once?** Follow keeps the point attached. Move once only places it now.
- **Moving a pinned point yourself has no lasting effect.** It jumps back to its object. Unpin it first.
- **If the object is destroyed**, its point unpins and stays at the last position.
- **Pin points to objects needs at least two picked instances.** With fewer, it does nothing.
- **Pins only copy layout positions.** If the object is on a layer with different parallax or scale, the line will look out of place. Put both on the same layer, or on layers with the same settings.

## 8. Point Co-ordinates and Fit Object to Line

### Layout or relative?

By default, points use **layout co-ordinates**. This is right for ropes, beams, trails and connectors.

With **Relative to object**, points are measured from the object's origin, and the line moves, rotates and resizes with the object. This is right for a line that is part of something else, such as a tail or an antenna:

```
Event: System -> On start of layout
  Action: Antenna: Set point co-ordinates -> Relative to object
  Action: Antenna: Set line -> 0, 0, 0, 0, -60, 0
  // straight up from the object's origin, wherever it moves
```

Choose the co-ordinates before you set the points. The action doesn't convert points that are already there.

### Fit object to line

A Tiled Background repeats its image across its own box. **Fit object to line** makes that box as long as the line and as high as its thickness, so the image repeats evenly along the line and never looks squashed. It also moves the object to the middle of the line. Leave it enabled unless you want the image to stretch with the line:

```
Event: System -> On start of layout
  Action: Spring: Set fit object to line -> Disabled
  Action: Spring: Set width -> 200
  // the 200 pixels of image are now stretched over the whole line, however long it gets
```

It only works with layout co-ordinates. With relative co-ordinates, the object keeps its own size.

### Collisions

Collisions follow the visible line, including its curves, so you can use normal collision conditions:

```
Event: Enemy -> Is overlapping another object -> Beam
  Action: Enemy: Subtract from -> Health, 20 * dt
```

## 9. Repeating, Stretching and Scrolling the Image

### Repeating

On a Tiled Background, the image repeats evenly however long the line gets. Use the object's own image scale to change how large the pattern is:

```
Event: System -> On start of layout
  Action: Rope: Set image X scale -> 0.5
  // the pattern repeats twice as often along the line
```

### Fitting the image to the thickness

A Tiled Background doesn't enlarge its image to fill a thicker line. If the line is thicker than the image is high, the image repeats across it. Either draw the image as high as the line is thick, or change the image Y scale:

```
Event: System -> On start of layout
  Action: Rope: Set point size -> -1, 40, -1
  Action: Rope: Set image Y scale -> 40 / Self.ImageHeight
```

### Scrolling

Use the Tiled Background's own **Set image X offset** action. The behavior never changes this setting:

```
Event: System -> Every tick
  Action: Beam: Set image X offset -> Self.ImageOffsetX - 200 * dt
  // change the sign if it scrolls the wrong way for your line
```

### Stretching

To make part of a line look elastic, set its **image width** with Set point size. That section then always shows the same amount of image, so the pattern stretches as the section gets longer:

```
Event: System -> On start of layout
  Action: Bungee: Pin points to objects -> Anchor, Follow
  Action: Bungee: Set point size -> -1, -1, 64
  // every section always shows 64 pixels of image; height -1 keeps the thickness
```

| Image width | Result |
|---|---|
| -1 | Leaves the current setting unchanged. |
| 0 | Automatic: the image repeats evenly. This is the default. |
| Above 0 | Always draws this many pixels of image between this point and the next. |

### Things to know

- **A Sprite cannot repeat or scroll.** Its image is stretched once along the line.
- **Looks upside down?** On a line drawn from left to right, the top of the image is on the lower side of the line. For images with a clear top and bottom, flip the image vertically in the image editor.

## 10. Ends, Corners and Waves

### Ends

| Ends | Look |
|---|---|
| Round | A rounded end, past the end point by half the thickness. |
| None | Stops exactly at the end point. Best for dotted lines and bars. |
| Square | A flat end, past the end point by half the thickness. |

### Corners

| Corners | Look | Speed |
|---|---|---|
| Simple | One straight join. Sharp bends look thinner. Fine for smooth curves. | Fastest |
| Sharp | A pointed corner. Very sharp bends are cut off instead, so no long spikes appear. | Fast |
| Cut off | The outside of the corner is cut flat. | Fast |
| Round | The outside of the corner is rounded. | Slowest |

```
Event: System -> On start of layout
  Action: Bolt: Set line style -> None, Sharp, 2
  // crisp corners suit lightning
```

### Waves

**Set wave** makes the line ripple. The words match the Sine behavior:

| Parameter | Meaning |
|---|---|
| Magnitude | How far the line moves either side, in pixels. 0 turns the wave off. |
| Wavelength | The length of one full wave along the line, in pixels. |
| Period | Seconds per cycle. 0 keeps the wave still, and a negative value reverses it. |
| Movement | Horizontal, Vertical, Horizontal and vertical, Across the line, or Z elevation. |
| Wave | Sine, Triangle, Sawtooth, Reverse sawtooth or Square. |

A line with two points is only a start and an end, so it has nothing in between to bend. Raise the **wave detail** in Set performance to add steps between the points:

```
Event: System -> On start of layout
  Action: Beam: Set performance -> 0, 40, Disabled
  // 40 steps between each pair of points
  Action: Beam: Set wave -> 6, 80, 0.5, Across the line, Sine
```

Use at least 8 steps per wave for a smooth look. A 400 pixel beam with a wavelength of 80 has 5 waves, so 40 steps is a good start.

**The wave also moves the ends**, including pinned ones. Keep the magnitude small enough for the objects at each end to cover it.

## 11. Lines in 3D

Every point has a **Z elevation**. In a 2D project, leave it at 0.

```
Event: System -> On start of layout
  Action: Cable: Set line -> TowerA.X, TowerA.Y, 200, TowerB.X, TowerB.Y, 260
```

### Flat lines and tubes

A flat line has no thickness when seen from the side. There are two ways to solve this:

- **Sides** above 2 makes a real 3D tube that looks right from every angle. 6 to 12 sides is enough for a cable. Tubes always use Simple corners.
- **3D facing** keeps the line flat but turns it. **Face camera** always turns towards the camera, which suits lasers and trails. **Up vector** stands the line at a right angle to a direction you choose.

```
Event: System -> On start of layout
  Action: Cable: Set line style -> Round, Simple, 8
  // a tube with 8 sides
  Action: Laser: Set 3D facing -> Face camera, 0, 0, 0
  // 0, 0, 0 uses the project's 3D camera object
```

### Attaching to 3D objects

Pinned points also follow the Z elevation of their object. With **Attach to**, a point can follow a face of a 3D shape, or a bone or mesh of a 3D model. Type the bone or mesh name as the image point:

```
Event: System -> On start of layout
  Action: Whip: Pin point to object -> 0, Hero, "hand_r", 3D model bone, Follow
```

### Things to know

- **Face camera needs a camera.** Without a 3D camera object in the project, enter a camera position as X, Y and Z, or the line stays flat.
- **A flat line that goes straight up is invisible.** With Flat facing it has no width in that direction. Use Face camera or a tube for vertical lines.
- **If a name or face is not found**, the point uses the object's origin instead.
- **Soft edges can cut out the objects behind them.** On a 3D layer, Construct draws the object with the lowest Z elevation first, and a line counts by its lowest point. Keep the lowest point of a glowing or dotted line a little higher than the bottom of the objects behind it.
- **Dots and arrows look squashed where a line points away from the camera.** The image is spaced by the real length of the line, but you see that part almost end-on. Set the image width of each point to the length you can see. [Throw over a wall in 3D](#51-throw-over-a-wall-in-3d) shows how. Looking at the line more from the side also helps.
- **The image can turn around a tube that goes almost straight up.** For tentacles and vertical pipes, use an image that looks the same all the way around, such as rings.

## 12. Performance

A line is only redrawn when something changes, so still lines cost almost nothing. A moving wave redraws every tick.

**Set performance** has three settings, and always sets all three:

| Parameter | Meaning |
|---|---|
| Maximum points | The most points to draw the line with. Extra points are skipped evenly. 0 means no limit. |
| Wave detail | Steps between each pair of points. 1 is the fastest. |
| Pause when off-screen | Stops updating the line while it is outside the screen. |

```
Event: System -> On start of layout
  Action: Trail: Set performance -> 24, 1, Disabled
```

### Limits for long lines

Each line has a limit on its drawing detail. Beyond it, the behavior skips some points evenly and the line looks simpler. With a wave detail of 1, roughly this many points can be drawn:

| Line | Points drawn at most |
|---|---|
| Flat, Round corners | About 110 |
| Flat, Sharp or Cut off corners | About 500 |
| Flat, Simple corners | About 1000 |
| Tube with 8 sides | About 220 |

For hand-drawn lines and other long, smooth lines, use Simple corners. They look the same when the points are close together:

```
Event: System -> On start of layout
  Action: Pencil: Set line style -> Round, Simple, 2
```

### Only pause lines that stay in place

Pause when off-screen suits any line that is often outside the screen, such as rivers and cables that the camera scrolls past. The line continues by itself as soon as it comes back into view. While it is paused, **LineLength and On line updated don't update**, so leave it off if your events depend on them.

## 13. Actions Reference

The categories match the action picker. Actions marked with ★ are highlighted there, and are the best place to start.

### Line

| Action | Description |
|---|---|
| Set line ★ | Draws a straight line between two positions. Replaces all points. |
| Set arc | Draws part of a circle, or a full circle, around a position. Replaces all points. |
| Set bezier curve | Draws a curve between two positions, pulled towards two control points. Replaces all points. |
| Smooth line | Turns the line into a smooth curve through its current points. Run it once. |
| Set line style | Sets the ends, the corners, and whether the line is flat or a 3D tube. |
| Set enabled | Turns the line on or off. While off, the object shows its plain image. |

### Points

| Action | Description |
|---|---|
| Add point ★ | Adds a point to the end of the line. |
| Insert point | Adds a point anywhere in the line. Later points move up by one. |
| Remove point | Removes a point. A line always keeps at least two. |
| Set point count | Adds or removes points at the end until the line has this many. |
| Set point position | Moves a point, and adds it if it doesn't exist yet. |
| Set point size ★ | Sets how thick the line is at one point, or at every point with index -1. Can also stretch the image. |

### Pin to objects

| Action | Description |
|---|---|
| Pin point to object ★ | Attaches a point to an object or one of its image points, so it follows it. |
| Pin points to objects ★ | Draws the line through every picked instance of an object, and follows them. Replaces all points. |
| Unpin point | Stops a point following its object. Use -1 for all points. |

### Wave

| Action | Description |
|---|---|
| Set wave | Makes the line ripple, like the Sine behavior. |
| Set wave magnitude | Sets how far the wave moves the line. Change it over time to fade a wave in or out. |

### Advanced

| Action | Description |
|---|---|
| Set performance | Sets how much detail the line is drawn with, and whether it pauses off-screen. |
| Set 3D facing | Sets which way a flat line faces in 3D. Not needed in 2D. |
| Set point co-ordinates | Chooses between layout co-ordinates and positions relative to the object. |
| Set fit object to line | Chooses whether the object is resized to match its line. |

## 14. Conditions Reference

| Condition | Description |
|---|---|
| Is enabled | True while the line is drawn on the object. |
| Compare point count | Compares the number of points in the line. |
| Is point pinned | True if a point is following an object. |

To check whether a wave is on, use the System condition Compare two values with `Rope.LineRenderer.WaveMagnitude > 0`.

## 15. Expressions Reference

Write them as `Rope.LineRenderer.PointX(0)`, or `Self.LineRenderer.PointX(0)` in the line's own actions.

| Expression | Returns | Description |
|---|---|---|
| PointCount | Number | The number of points in the line. The last point is `PointCount - 1`. |
| PointX(index) | Number | The layout X co-ordinate of a point. |
| PointY(index) | Number | The layout Y co-ordinate of a point. |
| PointZ(index) | Number | The layout Z elevation of a point. |
| PointHeight(index) | Number | The thickness of the line at a point, in pixels. |
| PointWidth(index) | Number | How much of the image is drawn between a point and the next, in pixels. |
| LineLength | Number | The length of the line, in pixels. |
| TextureLength | Number | How much of the image is drawn along the line, in pixels, including the ends. |
| WaveMagnitude | Number | How far the wave moves the line, in pixels. 0 if there is no wave. |
| Wavelength | Number | The length of one full wave, in pixels. |
| WavePeriod | Number | The duration of one wave cycle, in seconds. |

The point expressions return 0 for a point that doesn't exist. LineLength and TextureLength are updated when the line is drawn, after your events, so they show the length from the last time it was drawn.

## 16. Triggers Reference

| Trigger | Description |
|---|---|
| On line updated | Runs after the line has been redrawn. While a wave is moving, that is every tick. |
| On point count changed | Runs when points are added or removed with the point or pin actions. The shape actions (Set line, Set arc, Set bezier curve and Smooth line) don't run it. |

## 17. System Use Cases

Small examples that each focus on one part of the addon.

### Points

Add, move and remove points one by one.

**Scenario:** Draw a line with the mouse.

```
Event: Mouse -> On click -> Left, Clicked
  Action: Pencil: Set line -> Mouse.X, Mouse.Y, 0, Mouse.X + 1, Mouse.Y, 0
  // starts a new drawing
Event: Mouse -> Mouse button is down -> Left
  Condition: System -> Compare two values -> distance(Pencil.LineRenderer.PointX(Pencil.LineRenderer.PointCount - 1), Pencil.LineRenderer.PointY(Pencil.LineRenderer.PointCount - 1), Mouse.X, Mouse.Y), Greater than, 8
  Action: Pencil: Add point -> Mouse.X, Mouse.Y, 0, Self.Height
```

Only adding a point every 8 pixels keeps the line light and smooth.

**Scenario:** Undo the last part of a drawing.

```
Event: Keyboard -> On key pressed -> Z
  Action: Pencil: Remove point -> Self.LineRenderer.PointCount - 1
```

**Scenario:** Show how many points are left to use.

```
Event: Pencil -> On point count changed
  Action: InkText: Set text -> "Ink: " & (100 - Pencil.LineRenderer.PointCount)
```

### Thickness

Change how thick the line is, as a whole or point by point.

**Scenario:** Make a leaf shape that is thick in the middle.

```
Event: System -> On start of layout
  Condition: System -> For -> "Point", 0, 10
  Action: Leaf: Set point position -> loopindex, 100 + loopindex * 20, 200, 0
  Action: Leaf: Set point size -> loopindex, sin(loopindex * 18) * 60, -1
  // sin goes from 0 to 1 and back to 0 over 180 degrees
```

**Scenario:** Make a beam pulse.

```
Event: System -> Every tick
  Action: Beam: Set point size -> -1, 20 + sin(time * 360) * 6, -1
```

If another event redraws the beam with Set line every tick, put Set point size after it.

### Shapes

Draw a whole shape with one action.

**Scenario:** Draw a circle around the selected unit.

```
Event: System -> Every tick
  Action: Ring: Set arc -> Unit.X, Unit.Y, 40, 0, 360, 32
```

Set Ends to None, so the start and end of the circle don't overlap.

**Scenario:** Show the length of a measuring line.

```
Event: System -> Every tick
  Action: Ruler: Set line -> Start.X, Start.Y, 0, Mouse.X, Mouse.Y, 0
  Action: LengthText: Set text -> round(distance(Start.X, Start.Y, Mouse.X, Mouse.Y)) & " px"
```

Use LineLength instead of distance when the line has more than two points.

**Scenario:** Smooth a rough path once.

```
Event: Mouse -> On button released -> Left
  Action: Pencil: Smooth line -> 3
```

### Pins

Make points follow objects.

**Scenario:** A leash that can snap when it gets too long.

```
Event: System -> On start of layout
  Action: Leash: Pin point to object -> 0, Player, 0, Image point, Follow
  Action: Leash: Pin point to object -> 1, Dog, 0, Image point, Follow
Event: System -> Compare two values -> Leash.LineRenderer.LineLength, Greater than, 400
  Condition: Leash -> Is point pinned -> 1
  Action: Leash: Unpin point -> 1
```

**Scenario:** Connect only some instances.

```
Event: System -> Pick by comparison -> Lamp, Lamp.Circuit, Equal to, 2
  Condition: System -> Trigger once while true
  Action: Wire: Pin points to objects -> Lamp, Follow
```

The line only goes through the picked instances, so conditions decide who is connected.

### Waves

Add movement to a line.

**Scenario:** A flag that calms down when the wind stops.

```
Event: System -> On start of layout
  Action: Flag: Set performance -> 0, 24, Disabled
  Action: Flag: Set wave -> 12, 120, 1.5, Across the line, Sine
Event: System -> Compare variable -> Wind, Equal to, 0
  Action: Flag: Set wave magnitude -> max(0, Self.LineRenderer.WaveMagnitude - 6 * dt)
```

**Scenario:** Reverse the direction of a wave.

```
Event: Keyboard -> On key pressed -> R
  Action: Beam: Set wave -> Self.LineRenderer.WaveMagnitude, Self.LineRenderer.Wavelength, -Self.LineRenderer.WavePeriod, Across the line, Sine
```

### Image

Control how the image is drawn along the line.

**Scenario:** A spring that stretches between two objects.

```
Event: System -> On start of layout
  Action: Spring: Pin point to object -> 0, Ceiling, 0, Image point, Follow
  Action: Spring: Pin point to object -> 1, Weight, 0, Image point, Follow
  Action: Spring: Set point size -> 0, -1, 128
  // always draws the same 128 pixels of coils
```

**Scenario:** Freeze a section at its current length.

```
Event: Keyboard -> On key pressed -> F
  Action: Rope: Set point size -> 2, -1, Self.LineRenderer.PointWidth(2)
Event: Keyboard -> On key pressed -> U
  Action: Rope: Set point size -> 2, -1, 0
  // back to automatic
```

**Scenario:** Show how many links of a chain are visible. The chain image is one link, 32 pixels wide.

```
Event: Chain -> On line updated
  Action: LinksText: Set text -> round(Chain.LineRenderer.TextureLength / 32) & " links"
```

### Co-ordinates

Choose what the points are measured from.

**Scenario:** A tail that turns with its owner.

```
Event: System -> On start of layout
  Action: Tail: Set point co-ordinates -> Relative to object
  Action: Tail: Set line -> 0, 0, 0, -90, 0, 0
  Action: Tail: Set point size -> 1, 4, -1
Event: System -> Every tick
  Action: Tail: Set position -> Fish.X, Fish.Y
  Action: Tail: Set angle -> Fish.Angle
```

**Scenario:** Find where a relative line ends on the layout.

```
Event: System -> Every tick
  Action: Sparkle: Set position -> Tail.LineRenderer.PointX(1), Tail.LineRenderer.PointY(1)
```

PointX and PointY always return layout positions, even for relative lines.

### Turning lines on and off

Hide a line, or show the plain object.

**Scenario:** Hide a beam while it is not in use.

```
Event: Mouse -> Mouse button is down -> Left
  Action: Beam: Set visible -> Visible
Event: System -> Else
  Action: Beam: Set visible -> Invisible
```

**Scenario:** Swap between a rope and its plain image.

```
Event: Keyboard -> On key pressed -> H
  Event: Rope -> Is enabled
    Action: Rope: Set enabled -> Disabled
    // the object stays visible as a normal Tiled Background
  Event: System -> Else
    Action: Rope: Set enabled -> Enabled
```

Use Set visible to hide a line, and Set enabled only when you want to see the plain image.

### 3D

Draw lines above the layout.

**Scenario:** A power line between two poles.

```
Event: System -> On start of layout
  Action: Cable: Set line style -> Round, Simple, 8
  Event: System -> For -> "Point", 0, 12
    Action: Cable: Set point position -> loopindex, lerp(PoleA.X, PoleB.X, loopindex / 12), lerp(PoleA.Y, PoleB.Y, loopindex / 12), 200 - sin(loopindex * 15) * 30
    // hangs 30 pixels lower in the middle
```

**Scenario:** A laser that is always easy to see.

```
Event: System -> On start of layout
  Action: Laser: Set 3D facing -> Face camera, 0, 0, 0
```

### Performance

Keep many or long lines fast.

**Scenario:** Simplify trails when there are many.

```
Event: System -> Compare two values -> Trail.Count, Greater than, 50
  Condition: System -> Trigger once while true
  Action: Trail: Set performance -> 12, 1, Disabled
```

**Scenario:** Pause rivers outside the screen.

```
Event: System -> On start of layout
  Action: River: Set performance -> 0, 8, Enabled
  // safe here, because the river itself never moves
```

### Triggers

React when a line changes.

**Scenario:** Keep a label in the middle of a line.

```
Event: Cable -> On line updated
  Action: Label: Set position -> (Cable.LineRenderer.PointX(0) + Cable.LineRenderer.PointX(1)) / 2, (Cable.LineRenderer.PointY(0) + Cable.LineRenderer.PointY(1)) / 2
```

This only runs when the line is redrawn, so it does no work while nothing moves.

## 18. Game Use Cases

52 examples you can copy into your own game. Each one lists only the events that matter for the line.

| Looking for | See |
|---|---|
| Ropes and connections | 1, 2, 12, 13, 21, 25, 26, 27, 28, 42, 50 |
| Lasers, lightning and magic | 3, 4, 5, 23, 29, 34, 35, 38, 45, 52 |
| Trails and attacks | 6, 24, 30, 31, 32 |
| Aiming, paths and drawing | 22, 36, 37, 46, 47, 49, 51 |
| Roads, rivers and scenery | 7, 8, 20, 33, 40, 48 |
| Menus, maps and HUD | 9, 10, 11, 14, 15, 39, 41, 43 |
| Creatures and moving parts | 16, 24, 41, 44 |
| Saving, cleanup and speed | 17, 18, 19 |
| 3D games | 20, 48, 50, 51, 52 |

### 1. Simplest rope

**Scenario:** A rope hangs between two pegs.

```
Event: System -> On start of layout
  Action: Rope: Pin point to object -> 0, PegA, 0, Image point, Follow
  Action: Rope: Pin point to object -> 1, PegB, 0, Image point, Follow
```

### 2. Grappling hook

**Scenario:** Click to throw a hook, and hold to be pulled up. (Example project, layout 13.)

```
Event: Mouse -> On click -> Left, Clicked
  Action: Hook: Set position -> Mouse.X, Mouse.Y
  Action: Rope: Pin point to object -> 0, Player, 0, Image point, Follow
  Action: Rope: Pin point to object -> 1, Hook, 0, Image point, Follow
Event: Mouse -> Mouse button is down -> Left
  Action: Rope: Set visible -> Visible
  Action: Player: Set position -> lerp(Self.X, Hook.X, 1 - 0.2 ^ dt), lerp(Self.Y, Hook.Y + 40, 1 - 0.2 ^ dt)
Event: System -> Else
  Action: Rope: Set visible -> Invisible
```

### 3. Laser that stops at walls

**Scenario:** A turret fires a beam that ends at the first solid object. The turret has the Line of sight behavior.

```
Event: System -> Every tick
  Action: Turret: Cast ray -> Turret.X, Turret.Y, Turret.X + cos(Turret.Angle) * 2000, Turret.Y + sin(Turret.Angle) * 2000
  Event: Turret -> Ray intersected
    Action: Beam: Set line -> Turret.X, Turret.Y, 0, Turret.LineOfSight.HitX, Turret.LineOfSight.HitY, 0
  Event: System -> Else
    Action: Beam: Set line -> Turret.X, Turret.Y, 0, Turret.X + cos(Turret.Angle) * 2000, Turret.Y + sin(Turret.Angle) * 2000, 0
```

### 4. Bouncing laser

**Scenario:** A beam bounces off up to 5 mirrors. `RayAngle` is an instance variable of the emitter, which has the Line of sight behavior.

```
Event: System -> Every tick
  Action: Beam: Set line -> Emitter.X, Emitter.Y, 0, Emitter.X, Emitter.Y, 0
  Action: Emitter: Set value -> RayAngle, Self.Angle
  Event: System -> For -> "Bounce", 1, 5
    Action: Emitter: Cast ray -> Beam.LineRenderer.PointX(loopindex - 1) + cos(Self.RayAngle), Beam.LineRenderer.PointY(loopindex - 1) + sin(Self.RayAngle), Beam.LineRenderer.PointX(loopindex - 1) + cos(Self.RayAngle) * 2000, Beam.LineRenderer.PointY(loopindex - 1) + sin(Self.RayAngle) * 2000
    // starts 1 pixel ahead, so it doesn't hit the same mirror again
    Event: Emitter -> Ray intersected
      Action: Beam: Set point position -> loopindex, Emitter.LineOfSight.HitX, Emitter.LineOfSight.HitY, 0
      Action: Emitter: Set value -> RayAngle, Self.LineOfSight.ReflectionAngle
    Event: System -> Else
      Action: Beam: Set point position -> loopindex, Beam.LineRenderer.PointX(loopindex - 1) + cos(Emitter.RayAngle) * 2000, Beam.LineRenderer.PointY(loopindex - 1) + sin(Emitter.RayAngle) * 2000, 0
      Action: System: Stop loop
```

### 5. Lightning strike

**Scenario:** A jagged bolt crackles and fades out. It is thick at the cloud, thin at the target, and uneven in between. (Example project, layout 12.)

```
Event: Mouse -> On click -> Left, Clicked
  Action: Target: Set position -> Mouse.X, Mouse.Y
  Action: Bolt: Set opacity -> 100
Event: System -> Every X seconds -> 0.05
  Condition: System -> For Each -> Bolt
  Condition: System -> For -> "Point", 0, 12
  Action: Bolt: Set point position -> loopindex, lerp(Cloud.X, Target.X, loopindex / 12) + random(-22, 22) * (loopindex % 12 > 0), lerp(Cloud.Y, Target.Y, loopindex / 12) + random(-8, 8) * (loopindex % 12 > 0), 0
  // points 0 and 12 stay exactly on the cloud and the target
  Action: Bolt: Set point size -> loopindex, 44 * (1 - loopindex / 14) * random(0.6, 1.4), -1
  // every point gets its own thickness: about 44 at the cloud and 6 at the target
Event: System -> Every tick
  Action: Bolt: Set opacity -> Self.Opacity - 90 * dt
```

For a fuller strike, place two more Bolt objects in the layout and make them thinner: replace 44 with `(Self.IID = 0 ? 44 : 18)`. Set the image Y scale of each bolt to its average thickness divided by the image height, so the glow stays in the middle.

### 6. Comet tail

**Scenario:** A comet leaves a tail that gets thinner. (Example project, layout 6.)

```
Event: System -> On start of layout
  Action: Tail: Set line -> Comet.X, Comet.Y, 0, Comet.X, Comet.Y, 0
Event: System -> Every tick
  Action: Tail: Insert point -> 0, Comet.X, Comet.Y, 0, 24
Event: Tail -> Compare point count -> Greater than, 20
  Action: Tail: Remove point -> 20
Event: System -> For -> "Point", 0, Tail.LineRenderer.PointCount - 1
  Action: Tail: Set point size -> loopindex, 24 * (1 - loopindex / Self.LineRenderer.PointCount), -1
```

This adds a point per frame, so the tail is shorter on fast screens. Use Every X seconds with 0.016 to keep it more even.

### 7. River that flows

**Scenario:** A winding river scrolls its water texture. Place a few RiverMarker sprites along its path.

```
Event: System -> On start of layout
  Action: River: Pin points to objects -> RiverMarker, Move once
  Action: River: Set point size -> -1, 80, -1
  Action: River: Smooth line -> 8
Event: System -> Every tick
  Action: River: Set image X offset -> Self.ImageOffsetX - 50 * dt
```

### 8. Conveyor belt

**Scenario:** A curved belt moves boxes towards its end. `Speed` is an instance variable of the belt.

```
Event: System -> Every tick
  Action: Belt: Set image X offset -> Self.ImageOffsetX - Self.Speed * dt
Event: Box -> Is overlapping another object -> Belt
  Action: Box: Move at angle -> angle(Belt.LineRenderer.PointX(0), Belt.LineRenderer.PointY(0), Belt.LineRenderer.PointX(1), Belt.LineRenderer.PointY(1)), Belt.Speed * dt
```

This moves boxes along the first section. For a belt with bends, give each straight part its own Belt.

### 9. Node graph connectors

**Scenario:** Draggable panels stay linked by smooth curves.

```
Event: System -> Every tick
  Action: Link: Set bezier curve -> PanelA.X, PanelA.Y, PanelA.X + 100, PanelA.Y, PanelB.X - 100, PanelB.Y, PanelB.X, PanelB.Y, 16
```

### 10. Skill tree lines

**Scenario:** A line lights up when its skill is unlocked. The line is a Sprite with "Locked" and "Lit" animations.

```
Layer structure:
  Skill icons   (top)
  Skill lines
  Background
```

```
Event: Skill -> Is boolean instance variable set -> Unlocked
  Condition: System -> Pick by comparison -> TreeLine, TreeLine.SkillID, Equal to, Skill.ID
  Action: TreeLine: Set animation -> "Lit"
```

### 11. Tether health bar

**Scenario:** A bar between a boss and its healer gets thinner as the healer loses health.

```
Event: System -> Every tick
  Action: Tether: Set line -> Boss.X, Boss.Y, 0, Healer.X, Healer.Y, 0
  Action: Tether: Set point size -> -1, 4 + 16 * Healer.Health / 100, -1
```

### 12. Fishing line with sag

**Scenario:** A 480 pixel line hangs loose near the boat and pulls tight far away. (Example project, layout 14.) `Slack` is an instance variable of the rod.

```
Event: System -> Every tick
  Action: Rod: Set value -> Slack, max(0, 480 - distance(Rod.X, Rod.Y, Bobber.X, Bobber.Y)) * 0.35
  Action: FishingLine: Set bezier curve -> Rod.X, Rod.Y, lerp(Rod.X, Bobber.X, 0.3), Rod.Y + Rod.Slack, lerp(Rod.X, Bobber.X, 0.7), Bobber.Y + Rod.Slack, Bobber.X, Bobber.Y, 16
```

### 13. Physics rope

**Scenario:** A rope swings, sags and drapes over blocks. (Example project, layout 18.)

The line only draws the rope. The movement comes from a chain of small objects with the Physics behavior:

| Object | What it does |
|---|---|
| RopeNode | A small circle at every joint, about 13 pixels apart. The line follows these. |
| RopeBar | A solid piece between two nodes, a bit longer than the gap. It stops the rope from passing through blocks. |
| Block | The ground. Enable **Immovable** in its Physics properties. |

Both rope objects have an instance variable `Index`: nodes count 0, 1, 2 and so on, and each bar has the same number as the node before it. Make the first node immovable, so the rope hangs from it.

```
Event: System -> On start of layout
  Condition: System -> For Each -> RopeBar
  Condition: System -> Pick by evaluate -> RopeNode, RopeNode.Index = RopeBar.Index | RopeNode.Index = RopeBar.Index + 1
  Condition: System -> For Each -> RopeNode
  Action: RopeNode: Create revolute joint -> 0, RopeBar
  Action: Rope: Pin point to object -> RopeNode.Index, RopeNode, 0, Image point, Follow
  // every bar is joined to the node before it and the node after it
```

Give the rope objects the instance tag "rope". In their Physics properties, set the collision filter tags to "rope" and the mode to Exclusive, so the pieces don't push each other apart.

If you already have a chain of Physics objects, one **Pin points to objects** action is enough. The line follows them in the order they were created.

### 14. Radar sweep

**Scenario:** A glowing arc turns around a radar.

```
Event: System -> Every tick
  Action: Sweep: Set arc -> Radar.X, Radar.Y, 160, time * 120, time * 120 + 40, 12
```

### 15. Signal along a wire

**Scenario:** Dashes travel along a wire while its switch is on.

```
Event: Switch -> Is boolean instance variable set -> On
  Action: Wire: Set image X offset -> Self.ImageOffsetX - 300 * dt
```

### 16. Tentacle

**Scenario:** A tapered tentacle waves in the water. It belongs to a boss and turns with it.

```
Event: System -> On start of layout
  Action: Tentacle: Set point co-ordinates -> Relative to object
  Action: Tentacle: Set line -> 0, 0, 0, 240, 0, 0
  Action: Tentacle: Set point size -> 0, 40, -1
  Action: Tentacle: Set point size -> 1, 4, -1
  Action: Tentacle: Set performance -> 0, 30, Disabled
  Action: Tentacle: Set wave -> 12, 120, 2, Across the line, Sine
Event: System -> Every tick
  Action: Tentacle: Set position -> Boss.X, Boss.Y
  Action: Tentacle: Set angle -> Boss.Angle
```

### 17. Many trails at once

**Scenario:** A bullet game shows 100 trails without slowing down.

```
Event: Trail -> On created
  Action: Trail: Set line style -> None, Simple, 2
  Action: Trail: Set performance -> 12, 1, Disabled
```

### 18. Save and load

**Scenario:** Ropes and pins survive a savegame.

```
Event: Keyboard -> On key pressed -> F5
  Action: System: Save -> "slot1"
Event: Keyboard -> On key pressed -> F9
  Action: System: Load -> "slot1"
```

The behavior saves its points, pins, style and wave by itself. You don't need extra events.

### 19. Clean up lines without an owner

**Scenario:** A tether disappears when the object it is attached to is destroyed.

```
Event: Tether -> Is point pinned (inverted) -> 1
  Action: Tether: Destroy
```

A point unpins by itself when its object is destroyed. Pin the point when you create the tether, so it isn't removed too early.

### 20. 3D power line

**Scenario:** A cable climbs between two towers in a 3D layout. (For wires that hang and sway, see the 3D example project, layout 1.)

```
Event: System -> On start of layout
  Action: Cable: Set line style -> Round, Simple, 8
  Action: Cable: Set line -> TowerA.X, TowerA.Y, 120, TowerB.X, TowerB.Y, 200
```

### 21. Magic tether that hurts enemies

**Scenario:** A rippling tether joins a mage and an orb, and damages enemies that touch it.

```
Event: System -> On start of layout
  Action: Tether: Pin point to object -> 0, Mage, 0, Image point, Follow
  Action: Tether: Pin point to object -> 1, Orb, 0, Image point, Follow
  Action: Tether: Set performance -> 0, 30, Disabled
  Action: Tether: Set wave -> 5, 60, 0.4, Across the line, Sine
Event: System -> Every tick
  Action: Tether: Set image X offset -> Self.ImageOffsetX - 150 * dt
Event: Enemy -> Is overlapping another object -> Tether
  Action: Enemy: Subtract from -> Health, 10 * dt
```

### 22. Slingshot aim line

**Scenario:** A dotted line shows where the shot will go. (Example project, layout 15.)

```
Event: Mouse -> Mouse button is down -> Left
  Condition: System -> For -> "Point", 0, 30
  Action: AimLine: Set point position -> loopindex, Slingshot.X + (Slingshot.X - Stone.X) * 6 * loopindex * 0.06, Slingshot.Y + (Slingshot.Y - Stone.Y) * 6 * loopindex * 0.06 + 250 * (loopindex * 0.06) ^ 2, 0
  // one point for every 0.06 seconds of flight; 250 is half the gravity
```

Use an image of one dot with empty space beside it, and set Ends to None.

### 23. Tower defence beam

**Scenario:** A tower locks on to the nearest enemy. (Example project, layout 16.)

```
Event: System -> On start of layout
  Action: Beam: Set performance -> 0, 40, Disabled
  Action: Beam: Set wave -> 5, 70, 0.3, Across the line, Sine
Event: Enemy -> Pick nearest/furthest -> Nearest, Tower.X, Tower.Y
  Action: Beam: Set line -> Tower.X, Tower.Y, 0, Enemy.X, Enemy.Y, 0
```

### 24. Snake enemy

**Scenario:** A body follows its head and keeps its length. (Example project, layout 17.) `A` is an instance variable of the snake.

```
Event: System -> Every tick
  Action: Snake: Set point position -> 0, Head.X, Head.Y, 0
Event: System -> For -> "Point", 1, 20
  Action: Snake: Set value -> A, angle(Self.LineRenderer.PointX(loopindex - 1), Self.LineRenderer.PointY(loopindex - 1), Self.LineRenderer.PointX(loopindex), Self.LineRenderer.PointY(loopindex))
  Action: Snake: Set point position -> loopindex, Self.LineRenderer.PointX(loopindex - 1) + cos(Self.A) * 14, Self.LineRenderer.PointY(loopindex - 1) + sin(Self.A) * 14, 0
  Action: Snake: Set point size -> loopindex, 30 - loopindex * 1.3, -1
```

Limit how fast the head can turn, or the body may fold over itself.

### 25. Zip line

**Scenario:** The player slides down a cable. `OnZip` and `ZipT` are instance variables of the player.

```
Event: Player -> Is boolean instance variable set -> OnZip
  Action: Player: Add to -> ZipT, dt / 2
  Action: Player: Set position -> lerp(Zip.LineRenderer.PointX(0), Zip.LineRenderer.PointX(1), Player.ZipT), lerp(Zip.LineRenderer.PointY(0), Zip.LineRenderer.PointY(1), Player.ZipT) + 24
  // dt / 2 makes the ride take 2 seconds
  Event: Player -> Compare instance variable -> ZipT, Greater or equal, 1
    Action: Player: Set boolean -> OnZip, False
```

### 26. Cut the rope

**Scenario:** Swipe over a rope to cut it, so the loose end swings down.

```
Event: System -> On start of layout
  Action: Rope: Pin point to object -> 0, Hook, 0, Image point, Follow
  Action: Rope: Pin point to object -> 1, Candy, 0, Image point, Follow
Event: Mouse -> Mouse button is down -> Left
  Condition: Mouse -> Cursor is over object -> Rope
  Action: Rope: Unpin point -> 1
Event: Rope -> Is point pinned (inverted) -> 1
  Action: Rope: Set point position -> 1, lerp(Self.LineRenderer.PointX(1), Hook.X, 1 - 0.1 ^ dt), lerp(Self.LineRenderer.PointY(1), Hook.Y + 120, 1 - 0.1 ^ dt), 0
```

Release the candy in the same event, for example by turning on its Bullet or Physics behavior.

### 27. Rope bridge

**Scenario:** Two handrails run along the planks of a bridge. Each plank has the image points "left" and "right".

```
Event: System -> On start of layout
  Condition: System -> For Each -> Plank
  Action: RailLeft: Pin point to object -> Plank.IID, Plank, "left", Image point, Follow
  Action: RailRight: Pin point to object -> Plank.IID, Plank, "right", Image point, Follow
```

When the planks move, the rails move with them.

### 28. Balloon on a string

**Scenario:** A balloon floats above a child's hand on a loose string.

```
Event: System -> Every tick
  Action: String: Set bezier curve -> Hand.X, Hand.Y, Hand.X, Hand.Y - 60, Balloon.X, Balloon.Y + 80, Balloon.X, Balloon.Y, 12
```

The control points sit above the hand and below the balloon, so the string always leaves both ends upright.

### 29. Chain lightning

**Scenario:** Lightning jumps through the 4 enemies closest to the player.

```
Event: Keyboard -> On key pressed -> Space
  Action: Bolt: Set line -> Player.X, Player.Y, 0, Player.X, Player.Y, 0
  Action: Bolt: Set opacity -> 100
  Event: System -> For Each (ordered) -> Enemy, distance(Player.X, Player.Y, Enemy.X, Enemy.Y), Ascending
    Condition: System -> Compare two values -> loopindex, Less than, 4
    Action: Bolt: Set point position -> loopindex + 1, Enemy.X, Enemy.Y, 0
    Action: Enemy: Subtract from -> Health, 10
Event: System -> Every tick
  Action: Bolt: Set opacity -> Self.Opacity - 200 * dt
```

Add a fast wave with the Triangle shape to make it crackle.

### 30. Sword slash trail

**Scenario:** A bright trail follows the tip of a sword during an attack. The player has an image point named "tip" and a boolean `Attacking`.

```
Event: Player -> Is boolean instance variable set -> Attacking
  Condition: System -> Trigger once while true
  Action: Slash: Set line -> Player.ImagePointX("tip"), Player.ImagePointY("tip"), 0, Player.ImagePointX("tip"), Player.ImagePointY("tip"), 0
  Action: Slash: Set visible -> Visible
Event: Player -> Is boolean instance variable set -> Attacking
  Action: Slash: Insert point -> 0, Player.ImagePointX("tip"), Player.ImagePointY("tip"), 0, 30
  Event: Slash -> Compare point count -> Greater than, 10
    Action: Slash: Remove point -> 10
Event: System -> Else
  Action: Slash: Remove point -> Self.LineRenderer.PointCount - 1
  Event: Slash -> Compare point count -> Equal to, 2
    Action: Slash: Set visible -> Invisible
```

After the attack, the trail shrinks from its tail and then hides.

### 31. Whip attack

**Scenario:** A whip cracks towards the mouse. `WhipTip` is a small invisible sprite with the Tween behavior.

```
Event: Mouse -> On click -> Left, Clicked
  Action: WhipTip: Set position -> Player.X, Player.Y
  Action: WhipTip: Tween (two properties) -> "crack", Position, Mouse.X, Mouse.Y, 0.2, Out back
Event: System -> Every tick
  Action: Whip: Set bezier curve -> Player.X, Player.Y, Player.X, Player.Y - 80, lerp(Player.X, WhipTip.X, 0.6), WhipTip.Y - 60, WhipTip.X, WhipTip.Y, 14
Event: Enemy -> On collision with another object -> Whip
  Action: Enemy: Subtract from -> Health, 5
```

### 32. Skid marks

**Scenario:** A drifting car leaves tyre marks that fade away. `Skid` is a Tiled Background with the behavior.

```
Event: Car -> Is boolean instance variable set -> Drifting
  Condition: System -> Trigger once while true
  Action: System: Create object -> Skid, "Road", Car.X, Car.Y
  Action: Skid: Set line -> Car.X, Car.Y, 0, Car.X, Car.Y, 0
Event: Car -> Is boolean instance variable set -> Drifting
  Condition: System -> Pick last created -> Skid
  Condition: System -> Compare two values -> distance(Skid.LineRenderer.PointX(Skid.LineRenderer.PointCount - 1), Skid.LineRenderer.PointY(Skid.LineRenderer.PointCount - 1), Car.X, Car.Y), Greater than, 12
  Action: Skid: Add point -> Car.X, Car.Y, 0, Self.LineRenderer.PointHeight(0)
Event: System -> Every tick
  Action: Skid: Set opacity -> Self.Opacity - 10 * dt
Event: Skid -> Compare opacity -> Less or equal, 0
  Action: Skid: Destroy
```

Every drift makes its own object, so old marks fade on their own.

### 33. Growing vine

**Scenario:** A vine grows upwards out of a pot.

```
Event: System -> On start of layout
  Action: Vine: Set line -> Pot.X, Pot.Y, 0, Pot.X, Pot.Y - 1, 0
Event: System -> Every X seconds -> 0.1
  Condition: Vine -> Compare point count -> Less than, 40
  Action: Vine: Add point -> Self.LineRenderer.PointX(Self.LineRenderer.PointCount - 1) + random(-8, 8), Self.LineRenderer.PointY(Self.LineRenderer.PointCount - 1) - 8, 0, 14
  Event: System -> For -> "Point", 0, Vine.LineRenderer.PointCount - 1
    Action: Vine: Set point size -> loopindex, 14 * (1 - loopindex / Self.LineRenderer.PointCount), -1
    // the newest part is always the thinnest
```

### 34. Laser tripwire

**Scenario:** Stepping through a laser sets off the alarm.

```
Event: System -> On start of layout
  Action: Tripwire: Set line -> EmitterA.X, EmitterA.Y, 0, EmitterB.X, EmitterB.Y, 0
Event: Player -> Is overlapping another object -> Tripwire
  Condition: System -> Trigger once while true
  Action: Tripwire: Set color -> rgbEx(255, 0, 0)
  Action: Audio: Play -> Alarm, Not looping
```

### 35. Electric fence with a timer

**Scenario:** A fence switches on and off every 2 seconds. `Live` is an instance variable of the fence.

```
Event: System -> Every X seconds -> 2
  Action: Fence: Toggle boolean -> Live
Event: Fence -> Is boolean instance variable set -> Live
  Action: Fence: Set visible -> Visible
  Event: Player -> Is overlapping another object -> Fence
    Action: Player: Subtract from -> Health, 30 * dt
Event: System -> Else
  Action: Fence: Set visible -> Invisible
```

Invisible objects still collide, so the damage is a sub-event of the Live check.

### 36. Draw a flight path

**Scenario:** Drag from a plane to draw its route, then it follows the line. `Drawing` is an instance variable of the plane.

```
Event: Touch -> On touched object -> Plane, Start
  Action: Plane: Set boolean -> Drawing, True
  Action: Route: Set line -> Plane.X, Plane.Y, 0, Plane.X, Plane.Y, 0
Event: Touch -> On any touch end
  Action: Plane: Set boolean -> Drawing, False
Event: Plane -> Is boolean instance variable set -> Drawing
  Condition: System -> Compare two values -> distance(Route.LineRenderer.PointX(Route.LineRenderer.PointCount - 1), Route.LineRenderer.PointY(Route.LineRenderer.PointCount - 1), Touch.X, Touch.Y), Greater than, 16
  Action: Route: Add point -> Touch.X, Touch.Y, 0, 8
Event: System -> Compare two values -> distance(Plane.X, Plane.Y, Route.LineRenderer.PointX(1), Route.LineRenderer.PointY(1)), Greater than, 4
  Action: Plane: Set angle toward position -> Route.LineRenderer.PointX(1), Route.LineRenderer.PointY(1)
  Action: Plane: Move forward -> 80 * dt
  Action: Route: Set point position -> 0, Plane.X, Plane.Y, 0
Event: System -> Else
  Action: Route: Remove point -> 1
```

Remove point does nothing at two points, so the plane simply stops at the end of its route.

### 37. Show where a unit will walk

**Scenario:** A strategy game previews the route found by the Pathfinding behavior.

```
Event: Unit -> On path found
  Action: PathLine: Set line -> Unit.X, Unit.Y, 0, Unit.X, Unit.Y, 0
  Event: System -> For -> "Node", 0, Unit.Pathfinding.NodeCount - 1
    Action: PathLine: Set point position -> loopindex + 1, Unit.Pathfinding.NodeXAt(loopindex), Unit.Pathfinding.NodeYAt(loopindex), 0
```

Set line comes first to remove the points of the previous path.

### 38. Shield ring

**Scenario:** A wobbling energy ring surrounds the player.

```
Event: System -> On start of layout
  Action: Shield: Set line style -> None, Simple, 2
  Action: Shield: Set wave -> 4, 2 * pi * 60 / 8, 1, Across the line, Sine
  // the circle's length divided by 8 gives exactly 8 waves, so the ends meet
Event: System -> Every tick
  Action: Shield: Set arc -> Player.X, Player.Y, 60, 0, 360, 64
```

### 39. Cooldown ring on the HUD

**Scenario:** A ring empties while an ability recharges. The player has the Timer behavior.

```
Layer structure:
  HUD    (parallax 0, 0)
    DashRing
    DashIcon
  Game
```

```
Event: Player -> Is timer running -> "dash"
  Action: DashRing: Set visible -> Visible
  Action: DashRing: Set arc -> DashIcon.X, DashIcon.Y, 28, -90, 270 - 360 * Player.Timer.CurrentTime("dash") / Player.Timer.Duration("dash"), 32
  // -90 degrees is the top of the ring
Event: System -> Else
  Action: DashRing: Set visible -> Invisible
```

### 40. Road from markers

**Scenario:** Place a few markers in the Layout View and get a smooth race track.

```
Event: System -> On start of layout
  Action: Road: Pin points to objects -> RoadMarker, Move once
  Action: Road: Set point size -> -1, 120, -1
  Action: Road: Smooth line -> 8
  Action: RoadMarker: Set visible -> Invisible
Event: Car -> Is overlapping another object (inverted) -> Road
  Action: Car: Set max speed -> 120
Event: System -> Else
  Action: Car: Set max speed -> 400
```

Collisions follow the curves, so driving off the road slows the car down.

### 41. Robot arm

**Scenario:** A claw reaches for the mouse, and the elbow bends by itself. Both halves of the arm are 80 pixels long.

```
Event: System -> On start of layout
  Action: Arm: Pin point to object -> 0, Shoulder, 0, Image point, Follow
  Action: Arm: Pin point to object -> 2, Claw, 0, Image point, Follow
Event: System -> Every tick
  Action: Arm: Set value -> Bend, sqrt(max(0, 80 ^ 2 - (distance(Shoulder.X, Shoulder.Y, Claw.X, Claw.Y) / 2) ^ 2))
  Action: Arm: Set value -> A, angle(Shoulder.X, Shoulder.Y, Claw.X, Claw.Y) - 90
  Action: Arm: Set point position -> 1, (Shoulder.X + Claw.X) / 2 + cos(Self.A) * Self.Bend, (Shoulder.Y + Claw.Y) / 2 + sin(Self.A) * Self.Bend, 0
```

`Bend` and `A` are number instance variables of the arm.

### 42. Tug of war

**Scenario:** The rope between two teams shakes harder when both sides pull.

```
Event: System -> On start of layout
  Action: Rope: Pin point to object -> 0, TeamA, 0, Image point, Follow
  Action: Rope: Pin point to object -> 1, TeamB, 0, Image point, Follow
  Action: Rope: Set performance -> 0, 32, Disabled
  Action: Rope: Set wave -> 0, 90, 0.15, Vertical, Sine
Event: System -> Every tick
  Action: Rope: Set wave magnitude -> min(6, TeamA.Pull + TeamB.Pull)
```

### 43. Speech bubble tail

**Scenario:** The tail of a speech bubble always points at the character who is talking.

```
Event: System -> On start of layout
  Action: BubbleTail: Set line style -> None, Simple, 2
  Action: BubbleTail: Pin point to object -> 0, Bubble, 0, Image point, Follow
  Action: BubbleTail: Pin point to object -> 1, Speaker, "mouth", Image point, Follow
  Action: BubbleTail: Set point size -> 0, 30, -1
  Action: BubbleTail: Set point size -> 1, 0, -1
```

### 44. Fire hose

**Scenario:** Water sprays from a nozzle in an arc and spreads out.

```
Event: System -> Every tick
  Condition: System -> For -> "Point", 0, 20
  Action: Water: Set point position -> loopindex, Nozzle.X + cos(Nozzle.Angle) * 500 * loopindex * 0.05, Nozzle.Y + sin(Nozzle.Angle) * 500 * loopindex * 0.05 + 300 * (loopindex * 0.05) ^ 2, 0
  Action: Water: Set point size -> loopindex, 10 + loopindex * 2, -1
Event: System -> Every tick
  Action: Water: Set image X offset -> Self.ImageOffsetX - 500 * dt
Event: Fire -> Is overlapping another object -> Water
  Action: Fire: Subtract from -> Heat, 40 * dt
```

### 45. Tractor beam

**Scenario:** A flying saucer lifts objects with a beam that widens towards the ground.

```
Event: System -> On start of layout
  Action: Tractor: Set line style -> None, Simple, 2
  Action: Tractor: Set point size -> 0, 20, -1
  Action: Tractor: Set point size -> 1, 140, -1
Event: System -> Every tick
  Action: Tractor: Set point position -> 0, Saucer.X, Saucer.Y, 0
  Action: Tractor: Set point position -> 1, Saucer.X, Ground.Y, 0
Event: Cow -> Is overlapping another object -> Tractor
  Action: Cow: Set Y -> Self.Y - 60 * dt
```

Set point position keeps the two sizes. Set line would reset them.

### 46. Orbit preview

**Scenario:** A dotted oval shows the path of a planet around its sun.

```
Event: System -> On start of layout
  Action: Orbit: Set line style -> None, Simple, 2
  Event: System -> For -> "Point", 0, 64
    Action: Orbit: Set point position -> loopindex, Sun.X + cos(loopindex * 360 / 64) * 240, Sun.Y + sin(loopindex * 360 / 64) * 140, 0
Event: System -> Every tick
  Action: Planet: Set position -> Sun.X + cos(time * 30) * 240, Sun.Y + sin(time * 30) * 140
```

### 47. Connect the dots

**Scenario:** Drag through matching dots to link them. `Linked` is an instance variable of the dots.

```
Event: Touch -> On touched object -> Dot, Start
  Action: Dot: Set boolean -> Linked, True
  Action: Link: Set line -> Dot.X, Dot.Y, 0, Dot.X, Dot.Y, 0
  Action: Link: Set visible -> Visible
Event: Touch -> Is touching object -> Dot
  Condition: Link -> Is visible
  Condition: Dot -> Is boolean instance variable set (inverted) -> Linked
  Action: Dot: Set boolean -> Linked, True
  Action: Link: Insert point -> Self.LineRenderer.PointCount - 1, Dot.X, Dot.Y, 0, 10
Event: Touch -> Is in touch
  Action: Link: Set point position -> Self.LineRenderer.PointCount - 1, Touch.X, Touch.Y, 0
  // the last point always follows the finger
Event: Touch -> On any touch end
  Action: Link: Set visible -> Invisible
  Action: Dot: Set boolean -> Linked, False
```

### 48. 3D roller coaster

**Scenario:** A smooth rail runs through markers at different heights, and a cart rides along it. (3D example project, layout 3.) `T` is an instance variable of the cart.

```
Event: System -> On start of layout
  Action: Rail: Set line style -> Round, Simple, 6
  Action: Rail: Pin points to objects -> RailMarker, Move once
  Action: Rail: Smooth line -> 6
Event: Cart -> Compare instance variable -> T, Less than, Rail.LineRenderer.PointCount - 1
  Action: Cart: Set position 3D -> lerp(Rail.LineRenderer.PointX(int(Self.T)), Rail.LineRenderer.PointX(int(Self.T) + 1), Self.T % 1), lerp(Rail.LineRenderer.PointY(int(Self.T)), Rail.LineRenderer.PointY(int(Self.T) + 1), Self.T % 1), lerp(Rail.LineRenderer.PointZ(int(Self.T)), Rail.LineRenderer.PointZ(int(Self.T) + 1), Self.T % 1)
  Action: Cart: Add to -> T, 8 * dt
  // 8 points per second
```

This also works in 2D for anything that should travel along a line.

### 49. Draw a path for balls to roll along

**Scenario:** The player draws a path, and Physics balls roll along it. Dragging a dot changes the path while they roll. (Example project, layout 19.)

The path is a smooth line through objects called PathDot. The Physics behavior can't see the shape of a line, so hidden PathPiece objects lie along it, one between every two points. Place enough of them in the layout, and enable **Immovable** in their Physics properties.

```
Event: System -> Every tick
  Condition: System -> Compare two values -> PathDot.Count, Greater or equal, 2
  Action: Path: Pin points to objects -> PathDot, Move once
  Action: Path: Smooth line -> 4
  // starting again from the dots every tick keeps Smooth line from adding more and more points
Event: System -> Pick by comparison -> PathPiece, PathPiece.IID, Less than, Path.LineRenderer.PointCount - 1
  Action: PathPiece: Set position -> (Path.LineRenderer.PointX(Self.IID) + Path.LineRenderer.PointX(Self.IID + 1)) / 2, (Path.LineRenderer.PointY(Self.IID) + Path.LineRenderer.PointY(Self.IID + 1)) / 2
  Action: PathPiece: Set angle -> angle(Path.LineRenderer.PointX(Self.IID), Path.LineRenderer.PointY(Self.IID), Path.LineRenderer.PointX(Self.IID + 1), Path.LineRenderer.PointY(Self.IID + 1))
  Action: PathPiece: Set width -> distance(Path.LineRenderer.PointX(Self.IID), Path.LineRenderer.PointY(Self.IID), Path.LineRenderer.PointX(Self.IID + 1), Path.LineRenderer.PointY(Self.IID + 1)) + 4
Event: System -> Pick by comparison -> PathPiece, PathPiece.IID, Greater or equal, Path.LineRenderer.PointCount - 1
  Action: PathPiece: Set position -> -200, -200
Event: System -> Every X seconds -> 0.8
  Action: System: Create object -> Ball, "Game", Pipe.X, Pipe.Y
```

Give PathDot the Drag & Drop behavior to reshape the path. To draw a new one, destroy the dots and create a new dot every 50 pixels while the mouse button is held. The example project shows how.

### 50. Crane ropes on a 3D crate

**Scenario:** Four ropes join a crane hook to the corners of a 3D crate. (3D example project, layout 2.) Place four Rope objects, and add image points 1 to 4 to the corners of the crate's front face image. The front face is the one on top.

```
Event: System -> On start of layout
  Condition: System -> For Each -> Rope
  Action: Rope: Pin point to object -> 0, Hook, 0, Back face image point, Follow
  Action: Rope: Pin point to object -> 1, Crate, Self.IID + 1, Front face image point, Follow
  // the first rope has IID 0, so it goes to image point 1
```

The ropes now follow the crate when it moves, turns or is lifted.

### 51. Throw over a wall in 3D

**Scenario:** A dotted curve shows how a bomb will fly over a wall. (3D example project, layout 5.) `Step` is an instance variable of the bomb. The line is a Tiled Background with **3D facing** set to Face camera.

```
Event: System -> For -> "Point", 0, 30
  Action: AimLine: Set point position -> loopindex, lerp(Hero.X, Target.X, loopindex / 30), lerp(Hero.Y, Target.Y, loopindex / 30), lerp(50, 6, loopindex / 30) + sin(loopindex * 6) * 150
  // sin lifts the middle of the curve 150 pixels
Event: System -> For -> "Point", 0, 29
  Action: AimLine: Set point size -> loopindex, -1, sqrt(max(1, distance3d(AimLine.LineRenderer.PointX(loopindex), AimLine.LineRenderer.PointY(loopindex), AimLine.LineRenderer.PointZ(loopindex), AimLine.LineRenderer.PointX(loopindex + 1), AimLine.LineRenderer.PointY(loopindex + 1), AimLine.LineRenderer.PointZ(loopindex + 1)) ^ 2 - (distance3d(3DCamera.CameraX, 3DCamera.CameraY, 3DCamera.CameraZ, AimLine.LineRenderer.PointX(loopindex), AimLine.LineRenderer.PointY(loopindex), AimLine.LineRenderer.PointZ(loopindex)) - distance3d(3DCamera.CameraX, 3DCamera.CameraY, 3DCamera.CameraZ, AimLine.LineRenderer.PointX(loopindex + 1), AimLine.LineRenderer.PointY(loopindex + 1), AimLine.LineRenderer.PointZ(loopindex + 1))) ^ 2))
  // keeps the dots round: the real length of each piece, without the part that goes away from the camera
Event: Mouse -> On click -> Left, Clicked
  Action: Bomb: Set value -> Step, 0
Event: System -> Every tick
  Action: Bomb: Set value -> Step, min(30, Self.Step + 28 * dt)
  Action: Bomb: Set position 3D -> AimLine.LineRenderer.PointX(int(Self.Step)), AimLine.LineRenderer.PointY(int(Self.Step)), AimLine.LineRenderer.PointZ(int(Self.Step))
```

The example project also moves the bomb smoothly between the points.

### 52. Magic spiral around an object

**Scenario:** A glowing spiral turns around a crystal in 3D. (3D example project, layout 7.) Set **3D facing** to Face camera.

```
Event: System -> For -> "Point", 0, 72
  Action: Spiral: Set point position -> loopindex, Crystal.X + cos(loopindex * 15 + time * 90) * 80, Crystal.Y + sin(loopindex * 15 + time * 90) * 80, 46 + loopindex * 2.4
  Action: Spiral: Set point size -> loopindex, 20 * sin(loopindex * 2.5), -1
  // thin at both ends, thick in the middle
```

### Other game use cases

**Platformers** use lines for swinging ropes, zip lines, grappling hooks and moving chains that hold platforms.

**Shoot 'em ups** draw lasers, homing missile trails and boss tentacles.

**Bullet hell games** warn the player with thin lines before a wide laser fires along the same points.

**Puzzle games** connect pipes, wires and mirrors, and light up the line when a connection is correct.

**Match-three and word games** link the chosen tiles or letters while the player drags over them.

**Tower defence games** show targeting beams, chain lightning and the route enemies will take.

**Role-playing games** draw spell tethers, skill trees, and dotted travel routes on the world map.

**Strategy games** show movement arrows, supply routes and borders made from a list of positions.

**City builders** draw curved roads, power lines and water pipes between buildings.

**Factory and automation games** show conveyor belts, cables between machines and the flow of items.

**Racing games** build tracks from markers, and leave skid marks and boost trails.

**Endless runners** use trails behind the player, ropes to swing on, and hills made from a thick moving line.

**Fishing games** need a line that sags, pulls tight and snaps.

**Farming and gardening games** grow vines and roots, and draw a hose that follows the player.

**Survival games** let players place ropes, fences and tripwires between posts.

**Fighting games** add slash trails, stretchy arms and energy beams that push against each other.

**Hack and slash games** use sword trails, whips, chain weapons and hooks that pull enemies in.

**Roguelikes** combine effects on one beam, such as a wider, rippling or bouncing laser after an upgrade.

**Metroidvanias** use grapple beams, energy tethers and power cables that lead the player to a switch.

**Stealth games** draw laser grids, the edges of camera views and the path a guard will walk.

**Horror games** animate tentacles, flickering wires and a red thread through a dark house.

**Detective games** pin red string between photos and clues on an evidence board.

**Point-and-click adventures** let players drag a cable or key ring from one place to another.

**Visual novels** show relationship maps between characters, with lines that change color as the story moves on.

**Hacking games** connect nodes on a network map and send a pulse along the correct route.

**Space games** render orbits, tractor beams, docking cables and jump routes between stars.

**Flight and air traffic games** let players draw routes that planes follow.

**Submarine and diving games** use air hoses, sonar arcs and seaweed that sways with a slow wave.

**Golf and billiards games** preview the shot, including where the ball will bounce.

**Sports games** draw pass lines, throwing arcs and swing trails.

**Climbing games** tie the climber to anchor points with a rope that has a limited length.

**Physics sandboxes** draw ropes, springs and chains over Physics joints.

**Rhythm games** draw long notes that bend, and lines that pulse with the beat.

**Music and creative tools** let players draw with brushes, and show sound waves as a moving line.

**Card and board games** draw targeting arrows from a card to its target, and show the path of a piece.

**Arena and MOBA games** show skillshot previews, tethers between allies, and the attack range as a circle.

**Train games** bend tracks through stations and make the carriages follow the points.

**Party games** use skipping ropes, tug of war and tangled lines the players must sort out.

**Idle games** show resources flowing through pipes, faster after each upgrade.

**Educational apps** draw graphs, timelines, food chains and answers matched with lines.

**Children's games** let small hands trace letters, connect dots and find the way through a maze.

**Simulation and training apps** show cables, tubes and hoses that have to be connected in the right place.

## 19. C3 Debugger

Click the arrow beside Preview and choose **Debug layout**. Select your line object in the debugger and look for the **Line Renderer** section.

| Field | Meaning |
|---|---|
| enabled | Whether the line is drawn. |
| coordSpace | `absolute` is Layout, and `relative` is Relative to object. |
| pointCount | The number of points in the line. |
| pinnedPoints | How many points follow an object. |
| hostReady | Whether the behavior has read its object yet. |
| meshError | `none`, or `see console` if Construct could not change the object's shape. |
| renderedPointCount | How many points are really drawn. If this is lower than pointCount, the line was simplified. See [Performance](#12-performance). |
| meshColumns | Steps along the line in the object's mesh. |
| meshRows | Steps across the line: 2 for a flat line, or the number of sides plus 1 for a tube. |
| vertexCount | The total number of mesh points. The limit is 2048. |
| lineLength | The length of the line, in pixels. |
| textureMapping | The type of object: sprite, tiled background or other. |
| textureLength | How much of the image is drawn along the line. |
| stretchPoints | How many points have a fixed image width. |
| endCapStyle | Ends. `flat` is None. |
| joinStyle | Corners in use. `miter` is Sharp and `bevel` is Cut off. Tubes always show `simple`. |
| crossSection | Sides, and whether the line is flat (ribbon) or a tube. |
| waveMagnitude, wavelength, wavePeriod | The wave settings. |
| waveMovement, waveShape | The direction and shape of the wave. |
| waveResolution | Wave detail. |
| renderLOD | Maximum points, or `off` for no limit. |
| autoFit | Fit object to line. |
| ribbonFacing | 3D facing. `billboard` is Face camera. |
| cameraSource | Where Face camera gets its position from: manual, the 3D camera object, or none. |
| isCulled | Whether the line is paused because it is off-screen. |
| meshRebuildCount | How often the line has been redrawn. If it keeps rising while nothing should move, something changes the line every tick. |
| lastTickRebuilt | Whether the line was redrawn in the last tick. |

A few names differ from the ones in the editor because the debugger shows the behavior's internal names.

## 20. Scripting (C3 Script / JavaScript)

### Accessing the behavior

Use the name the behavior has on your object in the project. The default is `LineRenderer`:

```js
const rope = runtime.objects.Rope.getFirstInstance();
const line = rope.behaviors.LineRenderer;
```

### Calling actions from script

Every action is available as a method. It is the same function the event sheet runs, so the result is the same. Parameters are in the same order as in the action, and drop-down lists use a number starting from 0:

```js
line.SetLine(100, 100, 0, 400, 160, 0);
line.SetArc(300, 300, 80, 0, 360, 32);
line.SetBezierCurve(100, 300, 200, 100, 300, 500, 400, 300, 16);
line.SmoothLine(3);

line.AddPoint(500, 200, 0, 16);          // x, y, z, height
line.InsertPoint(0, 50, 80, 0, 16);      // index, x, y, z, height
line.SetPointPosition(1, 200, 220, 0);
line.SetPointsSize(-1, 24, -1);          // index (-1 = all), height, image width (-1 = keep)
line.SetPointCount(4);
line.RemovePoint(0);

line.SetLineStyle(0, 3, 2);              // ends, corners, sides
line.SetWave(6, 80, 0.5, 3, 0);          // magnitude, wavelength, period, movement, wave
line.SetWaveMagnitude(0);
line.SetPerformance(0, 1, 0);            // maximum points, wave detail, pause off-screen
line.SetFacing(1, 0, 0, 0);              // 3D facing, x, y, z
line.SetCoordSpace(0);                   // point co-ordinates
line.SetAutoFit(1);                      // fit object to line
line.SetEnabled(1);
```

Three method names differ from the action names because older projects depend on them: `SetFacing` is Set 3D facing, `SetCoordSpace` is Set point co-ordinates, and `SetAutoFit` is Set fit object to line. `SetPointsSize` is the current Set point size action. `SetPointSize`, without the extra s, is the old one, with a different parameter order.

| Parameter | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Ends | Round | None | Square | | |
| Corners | Simple | Sharp | Cut off | Round | |
| 3D facing | Flat | Face camera | Up vector | | |
| Point co-ordinates | Layout | Relative to object | | | |
| Movement | Horizontal | Vertical | Horizontal and vertical | Across the line | Z elevation |
| Wave | Sine | Triangle | Sawtooth | Reverse sawtooth | Square |
| Mode (pins) | Follow | Move once | | | |
| Enabled or disabled | Disabled | Enabled | | | |

**Attach to** uses 0 for Image point, 1 to 6 for the back, front, left, right, top and bottom faces, 7 for a 3D model bone and 8 for a 3D model mesh.

### Pinning from script

The pin methods expect an **object type** from `runtime.objects`, not an instance. Outside of events nothing is picked, so the method uses what Construct returns for that object type. This is fine when there is only one instance:

```js
line.PinPointToObject(0, runtime.objects.Player, "hand", 0, 0);  // index, object, image point, attach to, mode
line.UnpinPoint(-1);
```

To follow one certain instance out of many, move the point yourself every tick:

```js
line.SetPointPosition(1, enemy.x, enemy.y, 0);
```

### Reading state from script

The expressions and conditions are methods too, so write the brackets even when there are no parameters:

```js
line.PointCount();
line.PointX(0);              // also PointY, PointZ, PointHeight, PointWidth
line.LineLength();
line.TextureLength();
line.WaveMagnitude();        // also Wavelength, WavePeriod

line.IsEnabled();
line.IsPointPinned(1);
```

A few more values are available as properties, without brackets:

```js
line.MeshPointCount;           // the same as PointCount()
line.MeshRenderedPointCount;   // points really drawn
line.MeshVertexCount;          // the limit is 2048
line.MeshCoordSpace;           // "absolute" or "relative"
line.MeshEndCapStyle;          // "round", "flat" or "square"
line.MeshJoinStyle;            // "simple", "miter", "bevel" or "round"
line.MeshCrossSection;         // sides
```

### Listening to events from script

Use `on` and `off`. The two names are `OnMeshRebuilt` (On line updated) and `OnPointCountChanged`:

```js
const showCount = () => console.log("Points:", line.PointCount());

line.on("OnPointCountChanged", showCount);
line.off("OnPointCountChanged", showCount);

line.on("OnMeshRebuilt", () => console.log("Drawn once"), { once: true });
```

### Looping over points

```js
for (let i = 0; i < line.PointCount(); i++) {
  console.log(i, line.PointX(i), line.PointY(i));
}
```

### Complete example

A trail class that follows any instance:

```js
class Trail {
  constructor(lineInstance, target, maxPoints = 20, height = 24) {
    this.line = lineInstance.behaviors.LineRenderer;
    this.target = target;
    this.maxPoints = maxPoints;
    this.height = height;
    this.line.SetLine(target.x, target.y, 0, target.x, target.y, 0);
  }

  update() {
    const { line, target, maxPoints, height } = this;
    line.InsertPoint(0, target.x, target.y, 0, height);
    while (line.PointCount() > maxPoints) {
      line.RemovePoint(line.PointCount() - 1);
    }
    const count = line.PointCount();
    for (let i = 0; i < count; i++) {
      line.SetPointsSize(i, height * (1 - i / count), -1);
    }
  }
}

runOnStartup(async (runtime) => {
  runtime.addEventListener("beforeprojectstart", () => {
    const trail = new Trail(
      runtime.objects.Tail.getFirstInstance(),
      runtime.objects.Comet.getFirstInstance()
    );
    runtime.addEventListener("tick", () => trail.update());
  });
});
```

## 21. Saving and Loading

Lines are saved with Construct's normal **Save** and **Load** actions. You don't need to do anything extra.

```
Event: System -> On start of layout
  Action: Rope: Pin point to object -> 0, Player, 0, Image point, Follow
Event: Keyboard -> On key pressed -> F5
  Action: System: Save -> "slot1"
Event: Keyboard -> On key pressed -> F9
  Action: System: Load -> "slot1"
```

| Saved by the behavior | Saved by Construct with the object |
|---|---|
| Points, thickness and image widths | Position, size and angle |
| Which objects the points are pinned to | Image offset and image scale |
| Ends, corners, sides and 3D facing | Opacity, color and visibility |
| Wave settings and where the wave is in its cycle | Instance variables |
| Point co-ordinates, fit object to line and performance | Animation |

### Saving a drawing yourself

To keep a player's drawing outside a savegame, write the points to an Array and read them back:

```
Event: Keyboard -> On key pressed -> S
  Action: Points: Set size -> Pencil.LineRenderer.PointCount, 2, 1
  Event: System -> For -> "Point", 0, Pencil.LineRenderer.PointCount - 1
    Action: Points: Set at XY -> loopindex, 0, Pencil.LineRenderer.PointX(loopindex)
    Action: Points: Set at XY -> loopindex, 1, Pencil.LineRenderer.PointY(loopindex)
Event: Keyboard -> On key pressed -> L
  Action: Pencil: Set point count -> Points.Width
  Event: System -> For -> "Point", 0, Points.Width - 1
    Action: Pencil: Set point position -> loopindex, Points.At(loopindex, 0), Points.At(loopindex, 1), 0
```

Store `Points.AsJSON` with Local Storage to keep the drawing after the game is closed.

## 22. Feature Deep-Dive: How the Mesh Works

You don't need this section to use the addon. It explains what happens inside, which helps when a line doesn't look as you expect.

Construct can draw any Sprite or Tiled Background through a **mesh**: a grid of points laid over the object. In mesh co-ordinates, (0, 0) is the top-left of the object's box and (1, 1) is the bottom-right. Mesh points may lie outside that range, which is how a line can go anywhere on the layout.

### What happens on each redraw

After your events have run, the behavior checks whether anything changed. If so, it:

1. Moves every pinned point to its object.
2. Skips some points if the line is over its maximum, and turns relative co-ordinates into layout positions.
3. Splits each section by the wave detail, and works out the distance and direction at every step.
4. Builds one **column** for each step: two mesh points, one on each side of the line, half the thickness from the middle. The wave moves the whole column. Cut off and Round corners add more columns, and Round ends add four narrowing columns at each end.
5. Resizes the object to fit the line, if Fit object to line is enabled.
6. Converts every column from layout positions into the object's mesh co-ordinates, and writes them with `setMeshPoint`.

You can see the size of the result in the debugger, or in a script:

```js
console.log(line.MeshVertexCount, "of 2048 mesh points used");
```

### Why the object changes size

Construct draws the object's normal content into the mesh, from the left edge of its box to the right edge. A Tiled Background decides how often to repeat its image from the size of its box. The behavior therefore makes the box the size of the **unrolled line**: as wide as the line is long, and as high as the line is thick. This is also why Set image X offset and image scale work along the line without any help from the behavior.

A line from (100, 100) to (400, 100) with a thickness of 20 and Round ends gives a box of 320 x 20: 300 pixels of line, plus 10 pixels for each end.

### Flat lines and tubes

A flat line is a mesh of columns x 2. A tube places a ring of points around each column instead. A tube with 8 sides has 9 points per ring, because the first and last lie on the same spot to close the image around the tube. That is why tubes reach the limit of 2048 mesh points with fewer steps.

### When the mesh is recreated

Moving a mesh point is cheap. Creating a new mesh costs more, and only happens when the number of columns or sides changes: when you add points, change the style, or when Round corners need a different number of steps. If you have many lines that change all the time, Simple corners and a fixed number of points keep the mesh the same size.

## 23. Tips and Common Mistakes

- **"I can't see my line in the Layout View."** Behaviors can't draw in the editor. Preview the layout to see it.
- **"My thickness keeps resetting."** Set line, Set arc and Set bezier curve go back to the object's own height. Put Set point size after them, or move the points with Set point position instead.
- **"Set height didn't change my thickness."** Set height only sets the thickness while Fit object to line is enabled and the points use Layout co-ordinates. Otherwise, use Set point size with index -1.
- **"The position of my line object is wrong."** The behavior moves and resizes the object to fit the line. Use PointX and PointY to find out where the line is.
- **"My wave looks jagged, or doesn't show."** Raise the wave detail in Set performance. A line with two points needs extra steps to bend.
- **"Set performance reset my wave detail."** The action always sets all three values, so repeat the ones you want to keep.
- **"My long drawing loses its details."** Round corners allow about 110 points. Switch to Simple corners for up to about 1000.
- **"LineLength stopped changing."** The line is paused because it is off-screen. Turn off Pause when off-screen in Set performance if you need the value all the time.
- **"Smooth line made the game slow."** It adds points each time it runs. Use it once, not every tick.
- **"A line shoots off to the top-left corner."** Set point count adds points at (0, 0). Position them in the same event, or let Set point position add them for you.
- **"My rope image is cut or doubled when I make the line thicker."** Make the image as high as the line is thick, or change the image Y scale.
- **"The image doesn't repeat."** Use a Tiled Background. A Sprite always stretches one image along the line.
- **"My pinned line is in the wrong place on the HUD."** The two objects are on layers with different parallax or scale. Put them on matching layers.
- **"Physics objects ignore the shape of my line."** The Physics behavior only sees the line's object as a flat box. Lay hidden Physics objects along the line. See [Draw a path for balls to roll along](#49-draw-a-path-for-balls-to-roll-along).
- **"Set mesh point does nothing on this object."** The behavior controls the mesh and replaces your changes when it redraws the line.

## 24. Old Names

Version 2.2 only changed the names and descriptions of existing features. Projects made with 2.0 and 2.1 open and run as before.

| Before 2.2 | Now |
|---|---|
| Set co-ordinate space (Absolute, Relative) | Set point co-ordinates (Layout, Relative to object) |
| Set auto-fit to line | Set fit object to line |
| Set facing (Billboard) | Set 3D facing (Face camera) |
| End caps, Joins (Miter, Bevel), Cross-section points | Ends, Corners (Sharp, Cut off), Sides |
| Pin mode Pinned, Once | Follow, Move once |
| Maximum drawn points, Wave resolution, Off-screen culling | Maximum points, Wave detail, Pause when off-screen |

These still work in events that already use them, but are hidden when you add new events:

| Hidden | Use instead |
|---|---|
| Set point size (index, width, height) | The new Set point size (index, height, image width) |
| Set size of all points | Set point size with index -1 |
| Set point to 3D model node | Pin point to object, attached to a 3D model bone or mesh |
| Is wave active | Compare WaveMagnitude with 0 |
| Compare co-ordinate space | No replacement. You choose the co-ordinates yourself. |
