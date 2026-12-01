---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 3012 - Disk write error or file locked by another process.

## Symptoms

You encounter the following error message: "Disk write error or file is locked by another process. (Code 3012)"
in PowerDocs when saving a document.

## Causes

An I/O operation failed while writing content to the target file.
Causes include:
- The target file is opened and exclusively locked by another application or text editor.
- The storage drive is full and has no available space.
- A physical drive I/O error occurred during writing.

## Solutions

1. Close any other software or text editor that might have the file locked.
2. Check your drive's available disk space and free up space if necessary.
3. Use **File > Save As** to save your changes under a different file name.
