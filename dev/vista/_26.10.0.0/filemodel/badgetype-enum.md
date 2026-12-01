---
iacontent: true
title: BadgeType enum
---
# BadgeType Enumeration

Defines status badges and icon indicators attached to a stencil. This is a bitwise flags enumeration (`[Flags]`), allowing multiple badges to be displayed simultaneously.

Serialized as an integer (`ushort`) in the `Badges` property of a stencil.

| Value (`ushort`) | Hex      | Name               | Description                                       |
|------------------|----------|--------------------|---------------------------------------------------|
| 0                | `0x0000` | `None`             | No badge displayed                                |
| 1                | `0x0001` | `ErrorOrange`      | Orange error indicator                            |
| 2                | `0x0002` | `ErrorRed`         | Red error indicator                               |
| 4                | `0x0004` | `WarningOrange`    | Orange warning indicator                          |
| 8                | `0x0008` | `WarningRed`       | Red warning indicator                             |
| 16               | `0x0010` | `RoundCheckGreen`  | Green rounded checkmark (OK / Success)            |
| 32               | `0x0020` | `SquareCheckGreen` | Green square checkmark                            |
| 64               | `0x0040` | `ShieldAlert`      | Security shield with alert exclamation            |
| 128              | `0x0080` | `ShieldError`      | Security shield with error cross                  |
| 256              | `0x0100` | `Asterisk`         | Asterisk indicator                                |
| 512              | `0x0200` | `Fire`             | Critical / fire incident icon                     |
| 1024             | `0x0400` | `Ligthning`        | High priority / lightning bolt icon               |
| 2048             | `0x0800` | `PauseCircle`      | Paused state indicator                            |
| 4096             | `0x1000` | `PlayCircle`       | Running / active state indicator                  |
| 8192             | `0x2000` | `Timer`            | Pending / timer indicator                         |
