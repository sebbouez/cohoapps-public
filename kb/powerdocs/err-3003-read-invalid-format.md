---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 3003 - The file format is invalid or corrupted.

## Symptoms

You encounter the following error message: "The file format is invalid or corrupted. (Code 3003)"
in PowerDocs when opening a document.

## Causes

The editor encountered unexpected data while reading or parsing the file format.
Causes include:
- The file is not a valid text/Markdown document (e.g. attempting to open a binary executable or image file).
- The file encoding is incompatible or corrupted.
- The document structure was corrupted during an incomplete write operation.

## Solutions

1. Ensure the file you are attempting to open is a text file formatted in Markdown (`.md`).
2. Open the file in a standard text editor to inspect its content and encoding (UTF-8 recommended).
3. If the file was corrupted, restore a previous working copy or backup version.

