---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 3001 - The specified file was not found.

## Symptoms

You encounter the following error message: "The specified file was not found. (Code 3001)"
in PowerDocs when trying to open a document from the File menu, Recent Files list, or Explorer panel.

## Causes

The document file could not be located at the specified path.
Common causes include:
- The file was moved, renamed, or deleted outside of PowerDocs.
- The file path references a network share or external USB drive that is currently disconnected.
- A shortcut or recent file entry points to an obsolete file location.

## Solutions

1. Verify that the file exists on your drive using your file manager.
2. If the file was moved, use **File > Open File** to browse to its new location.
3. Reconnect any unplugged USB drive or re-establish your network share connection if the document is stored remotely.
