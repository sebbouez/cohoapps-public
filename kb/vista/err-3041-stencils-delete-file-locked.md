---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 3041 - This shape library is used by another process and cannot be deleted.

## Symptoms

You encounter the following error message: "[3041] This shape library is used by another process and cannot be deleted."
when deleting a shape library from the **Installed** tab of the shape libraries manager (**Tools** > **Manage shape libraries**).

## Causes

The library file is locked by another process. This can happen if:
- Another instance of Vista is running and is reading the library.
- An antivirus, backup or synchronization software is currently accessing the file.

## Solutions

1. Close the other instances of Vista.
2. Wait a few moments for any antivirus scan or synchronization to finish, then retry the deletion.
3. If the problem persists, close Vista and delete the ZIP file manually from the shape libraries folder:
   - Windows: `%LOCALAPPDATA%\Vista\collections`
   - Linux: `~/.local/share/Vista/collections`
