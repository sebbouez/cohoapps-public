---
title: Creating Drawings
appliesTo:
  - PowerDocs 26.10 and later
---

# Creating Drawings in PowerDocs

PowerDocs lets you add diagrams straight into your documents with **drawing areas**. A drawing area is a vector canvas
that sits in the text flow like a table or an image. You can fill it with shapes, connect the shapes with lines, and
format them to build flowcharts, architecture diagrams or simple illustrations, all without leaving your document.

This guide covers how to:

- [Insert a drawing area](#insert-a-drawing-area)
- [Add shapes](#add-shapes-to-a-drawing)
- [Connect shapes](#connect-shapes)
- [Rotate and flip shapes](#rotate-and-flip-shapes)
- [Change shape styles](#change-shape-styles)


## Insert a Drawing Area

1. In your document, place the cursor where you want the drawing to appear.
2. From the **Insert** menu, select **Insert drawing**.

An empty drawing area appears at the cursor position.

### Work inside a drawing area

To edit a drawing, **click inside its drawing area** first. The area becomes active: its frame is highlighted and the
**Drawing tools** and **Shape format** sections appear in the ribbon. The commands in the **Drawing** menu are only
available while a drawing area is active.

To go back to typing text, click anywhere outside the drawing area.

### Resize or delete a drawing area

- **Resize**: while the drawing area is active, drag the handles on its edges.
- **Delete**: make the drawing area active, make sure no shape is selected (press `Esc` to clear the selection), then
  press `Delete` or `Backspace`.

> [!TIP]
> You can copy and cut an entire drawing area and paste it elsewhere in the same document or into another document.


## Add Shapes to a Drawing

With a drawing area active, add a shape in one of these ways:

- In the ribbon, open the shape gallery in the **Drawing tools** section and click a shape.
- From the **Drawing** menu, select a shape.

The shape is added to the active drawing area with a default size and position.

### Available shapes

| Category             | Shapes                                                                                                                                                    |
|:---------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Rectangles**       | Rectangle, Rounded rectangle, Rectangle with a beveled corner, Rectangle with a rounded corner, Rectangle with beveled diagonal corners, Rectangle with rounded diagonal corners |
| **Basic shapes**     | Ellipse, Triangle, Right triangle, Diamond, Parallelogram, Trapezoid, Hexagon, Octagon                                                                    |
| **3D shapes**        | Cylinder, Cube                                                                                                                                            |
| **Arrows**           | Right, left, up and down arrows, Double arrow, Bent arrows (right-up, right-down, left-up, left-down)                                                     |
| **Text**             | Text box                                                                                                                                                  |

### Select, move and resize shapes

- **Select a shape**: click it.
- **Select several shapes**: hold `Shift` or `Ctrl` and click each shape, or drag a selection rectangle over an empty
  part of the drawing area. `Ctrl+A` selects every shape.
- **Clear the selection**: press `Esc`.
- **Move**: drag the selected shapes. Green guides appear when a shape lines up with another one, and the shape snaps
  into alignment.
- **Resize**: drag one of the round handles around the selected shape (corners or middle of each side).
- **Delete**: select the shapes and press `Delete`.

### Add text to a shape

Any shape can contain text, not only text boxes:

1. Double-click the shape.
2. Type your text. Press `Enter` to start a new line.
3. To finish, click outside the shape or press `Tab`. Press `Esc` to cancel your changes.

### Align and arrange shapes

Right-click a selection, or open the **Drawing** menu, to access:

- **Alignment**: aligns the selected shapes with the left, right, top or bottom edge of the first selected shape, or
  centers them horizontally or vertically relative to each other.
- **Organise**: changes the stacking order of overlapping shapes with **Bring to front**, **Bring forward**,
  **Send backward** and **Send to back**.


## Connect Shapes

Connections are lines that link two shapes. They stay attached to the shapes: when you move a shape, its connections
follow.

PowerDocs offers three connection styles:

| Command                  | Result                                                                  |
|:-------------------------|:------------------------------------------------------------------------|
| **Connect (straight)**   | A direct straight line between the two shapes.                          |
| **Connect (orthogonal)** | A line made of horizontal and vertical segments with right angles.      |
| **Connect (curved)**     | A smooth curved line.                                                   |

To connect two shapes:

1. With the drawing area active, click a connection command in the **Drawing tools** section of the ribbon, or in
   the **Drawing** menu.
2. Move the pointer over the source shape. Four connection points appear on its sides.
3. Press the mouse button on one of the connection points and drag towards the target shape.
4. When the connection points of the target shape appear, release the mouse button over one of them. The connection
   point turns solid blue when the line is attached to it.

The connection is created and the command ends. Repeat the steps for each connection you need.

> [!NOTE]
> The mouse button must be pressed exactly on a connection point of the source shape. Clicking anywhere else cancels
> the connection command.

### Adjust the path of a connection

Select a connection to display its editing handles:

- **Orthogonal connections**: drag the blue handle in the middle of a segment to move that segment.
- **Straight connections**: drag a blue handle to move a bend point, or drag a hollow handle in the middle of a
  segment to create a new bend point.
- **Curved connections** follow an automatic path and cannot be edited.

The green markers at each end of a selected connection show its direction: the solid one marks the start, the ringed
one marks the end.


## Rotate and Flip Shapes

Shapes rotate in quarter turns. Select one or more shapes, then open the **Drawing** menu or right-click the
selection:

| Command                 | Effect                                                                  |
|:------------------------|:------------------------------------------------------------------------|
| **Rotate left**         | Rotates the selected shapes a quarter turn (90°) counterclockwise.      |
| **Rotate right**        | Rotates the selected shapes a quarter turn (90°) clockwise.             |
| **Flip vertically**     | Mirrors the shapes top to bottom.                                       |
| **Flip horizontally**   | Mirrors the shapes left to right.                                       |

Apply a command several times to reach 180° or 270°.


## Change Shape Styles

PowerDocs gives you two ways to format shapes: quick commands in the ribbon for common changes, and the
**Shape Format** panel for precise control. Changes apply to all the selected shapes at once, and can be undone with
**Undo**.

### Quick formatting from the ribbon

When shapes are selected, the **Shape format** section of the ribbon provides:

- **Quick styles**: a gallery of predefined styles based on the document theme colors. Each style fills the shapes with
  a light shade of a theme color and outlines them with the same color.
- **Text color**: sets the color of the shape text.
- **Fill**: sets the fill color of the shape.
- **Border**: sets the outline color of the shape.

Hover over a style or a color to preview the result on your shapes before you apply it.

### The Shape Format panel

Open the **Shape Format** panel from the right side panel bar. With one or more shapes selected, it shows the
following settings:

| Group              | Settings                                                                                                                                  |
|:-------------------|:------------------------------------------------------------------------------------------------------------------------------------------|
| **Text color**     | Color of the shape text.                                                                                                                  |
| **Text alignment** | Position of the text in the shape, on a 3 × 3 grid (top, middle, bottom × left, center, right).                                           |
| **Text padding**   | Space between the text and the shape edges (left, top, right, bottom).                                                                    |
| **Border**         | **Line style** (solid, dashed, dotted, dash-dot, dash-dot-dot, double line), **Width** and **Line color**.                                |
| **Fill**           | **Solid**: one fill color. **Texture / Gradient**: a fill pattern (linear or radial gradient, stripes, crosshatch, dots) using **Color 1** and **Color 2**. **Opacity** sets the fill transparency. |
| **Ends**           | Connections only. Choose the **Start** and **End** style of the line: none, arrow, double arrow, simple arrow, open arrow or diamond.      |

> [!TIP]
> Select a connection and set its **Ends** to turn a plain line into an arrow that shows the flow of your diagram.
