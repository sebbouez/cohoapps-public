---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 3011 - Destination directory was not found or path is invalid.

## Symptoms

You encounter the following error message: "The destination directory was not found or path is invalid. (Code 3011)"
in PowerDocs when saving a document.

## Causes

The destination directory path no longer exists or cannot be accessed.
Causes include:
- The target directory was deleted or renamed while the file was open in PowerDocs.
- The document path is on an unmounted external storage drive or disconnected network share.
- The file path string contains invalid path characters or exceeds path length limits.

## Solutions

1. Verify that the destination folder exists on your storage drive.
2. Reconnect any unmounted external drive or remote network share.
3. Use **File > Save As** to choose an existing directory path to save your document.
