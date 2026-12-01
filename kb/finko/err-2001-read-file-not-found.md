---
iacontent: true
appliesTo:
  - Finko for Linux
  - Finko for Windows
---

# Error 2001 - The specified file was not found.

## Symptoms

You encounter the following error message: "The specified file was not found. (Code 2001)"
in Finko when trying to open a file from the File menu, Recent Files list, or command line argument.

## Causes

The Finko data file (`.finko`) could not be located at the specified path.
Common causes include:
- The file was moved, renamed, or deleted outside of Finko.
- The file path references an external drive or network share that is disconnected.
- A shortcut or recent file entry points to an obsolete file location.

## Solutions

1. Verify that the file exists on your drive using your file manager.
2. If the file was moved, use **File > Open File** to browse to its new location.
3. Reconnect any unplugged storage media or re-establish your network connection if the file is stored remotely.
