---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 2010 - Access denied: insufficient permissions to save the file in this directory.

## Symptoms

You encounter the error message "[2010] Access denied: insufficient permissions to save the file in this directory." when attempting to save a document in Vista using `SaveCommand` or `SaveAsCommand`.

## Causes

1. Your user account lacks write permissions for the destination directory or target file.
2. The file is marked as read-only on the disk.
3. The destination folder resides in a protected system directory or restricted network share.

## Solutions

1. Use **Save As** to save the document in a folder where you have full write permissions (e.g., your Documents folder).
2. Check file properties in your file manager and uncheck the **Read-only** attribute if enabled.
3. On Linux/Windows, update folder permissions to grant Write access to your user account.
