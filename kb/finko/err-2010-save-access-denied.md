---
iacontent: true
appliesTo:
  - Finko for Linux
  - Finko for Windows
---

# Error 2010 - Access denied when writing to directory or saving file.

## Symptoms

You encounter the following error message: "Access denied when writing to directory or saving file. (Code 2010)"
in Finko when using **File > Save As...** to save a data file.

## Causes

Finko does not have write permissions for the destination directory or target file.
Common causes include:
- Saving to a protected system directory (e.g. `/usr/`, `/etc/`, `C:\Program Files\`).
- The existing target file is marked as read-only.
- The folder is owned by another user or requires administrator/root privileges.

## Solutions

1. Choose a user-writable folder such as your Documents or Personal directory.
2. Verify that the target file is not marked read-only in its file properties.
3. Check the folder's write permissions on your system.
