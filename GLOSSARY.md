# 3D Print Tools

Calculators that give the dimensions for CAD drawings of 3D-printed parts. The first calculator gives the dimensions of an enclosure around a part.

## Language

All lengths are in millimeters.

**Project**:
One thing that the user designs, for example an enclosure for an ESP32 prototype board. A project contains constraints, and more than one calculator can use it.
_Avoid_: File, document, design. "File" alone is not a project. See "Project file".

**Project setting**:
One of the three values that a project supplies to all its constraints: the default wall thickness, the default clearance, and the decimal places.
_Avoid_: Option, preference, parameter

**Project file**:
A copy of one project outside the app, which an export writes and an import reads. A project file is not the project: an import of a project file always makes a new project.
_Avoid_: Backup, export, save file

**Constraint**:
One labelled measurement along one direction, which belongs to one project. It gives the inner size and the outer size, and each of those is the value of one dimension constraint in FreeCAD.
_Avoid_: Dimension, row, measurement

**Constraint draft**:
The values of one constraint as the user typed them, before a Save. A constraint draft is not a constraint until the app accepts it.
_Avoid_: Form data, unsaved constraint

**Line**:
One constraint as the constraints table shows it, with its effective values, its inner size, and its outer size.
_Avoid_: Row, entry

**Part size**:
The length of the enclosed object along one direction.
_Avoid_: Part length, object size

**Clearance**:
The length of the gap between the part and one wall.
_Avoid_: Gap, tolerance, play

**Wall thickness**:
The length through one wall of the enclosure.
_Avoid_: Wall width, wall size

**Wall count**:
The number of walls that a constraint includes: 1 or 2. Each wall has one clearance, so the wall count is also the number of clearances. A wall count of 1 is for a feature where a different constraint already includes the other wall, for example a bump-out.
_Avoid_: Multiplier, clearance count

**Inner size**:
The length of the empty space that holds the part: the part size plus one clearance for each wall.
_Avoid_: Pocket size, cavity size

**Outer size**:
The length to the outside faces of the walls: the inner size plus one wall thickness for each wall.
_Avoid_: Total size, external size

**Default**:
A wall thickness or a clearance that a project supplies when there is no override.

**Override**:
A wall thickness or a clearance that replaces the project default for one constraint.

**Decimal places**:
The maximum number of digits after the decimal point in each inner size and outer size of a project.
_Avoid_: Precision, rounding

**Effective value**:
The wall thickness or the clearance that applies to one constraint: its override if there is one, or else the project default.
_Avoid_: Actual value, resolved value, final value
