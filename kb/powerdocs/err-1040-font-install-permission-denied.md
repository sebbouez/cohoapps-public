---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 1040 - Insufficient permissions to install or register the font.

## Symptoms

You encounter the following error message: "Insufficient permissions to install or register the font. (Code 1040)"
after downloading a font in PowerDocs.

## Causes

PowerDocs downloaded the font file successfully, but failed to dynamically register it into the runtime font collection.
Causes include:
- System security policies preventing dynamic font registration.
- Access denied when reading or loading the downloaded font file into the rendering engine.
- Corrupted or locked font file during the registration phase.

## Solutions

1. Check system policies regarding custom font installation.
2. Manually copy the downloaded font file into your operating system's standard font directory.
3. Restart PowerDocs so the application scans system fonts upon startup.
