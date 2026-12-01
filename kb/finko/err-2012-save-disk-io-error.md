---
iacontent: true
appliesTo:
  - Finko for Linux
  - Finko for Windows
---

# Error 2012 - Disk write error or file locked by another process.

## Symptoms

You encounter the following error message: "Disk write error or file locked by another process. (Code 2012)"
in Finko when saving a database file.

## Causes

The operating system was unable to complete the file write operation.
Common causes include:
- The target storage volume is full (no available disk space).
- The file is actively locked by another application, backup utility, or background cloud synchronization client.
- The storage medium experienced a hardware or communication error.

## Solutions

1. Check available disk space on the target volume and free up storage if necessary.
2. Close any external program or database viewer that may have opened the `.finko` file.
3. Pause active cloud sync clients while saving or save to a local staging directory.
