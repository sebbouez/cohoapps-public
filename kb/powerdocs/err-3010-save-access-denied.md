---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 3010 - Access denied when writing to directory or saving file.

## Symptoms

You encounter the following error message: "Access denied. Insufficient permissions to write to the directory or save the file. (Code 3010)"
in PowerDocs when attempting to save an open document.

## Causes

PowerDocs does not have write permissions for the file or target directory.
Common causes include:
- The target file is set to Read-Only attribute in the file system.
- The destination folder lacks write permissions for your user account.
- The directory is located in a protected system path.

## Solutions

1. Right-click the file, open Properties, and uncheck the **Read-Only** attribute if set.
2. Ensure your user account has Write permissions for the destination directory.
3. Use **File > Save As** to save your document to an alternative location such as your user Documents folder.
