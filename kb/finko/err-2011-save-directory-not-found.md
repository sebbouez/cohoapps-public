---
iacontent: true
appliesTo:
  - Finko for Linux
  - Finko for Windows
---

# Error 2011 - Destination directory was not found or path is invalid.

## Symptoms

You encounter the following error message: "Destination directory was not found or path is invalid. (Code 2011)"
in Finko when saving a file.

## Causes

The folder selected as destination does not exist or the provided path contains invalid characters.
Common causes include:
- The target folder was deleted, unmounted, or renamed before saving.
- The path points to an unavailable network share or unmounted external drive.
- The filename contains characters not permitted by your operating system.

## Solutions

1. Browse to an existing, valid destination directory.
2. Verify that any external drive or network share is mounted and ready.
3. Ensure the filename does not contain invalid characters (such as `*`, `?`, `:`, `<`, `>`, `|`).
