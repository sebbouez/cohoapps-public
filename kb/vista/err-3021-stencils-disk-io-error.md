---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 3021 - Write error: insufficient disk space or file used by another process.

## Symptoms

You encounter the following error message: "[3021] Write error: insufficient disk space or file used by another process."
when downloading or updating a shape library in the shape libraries manager (**Tools** > **Manage shape libraries**).

## Causes

Vista could not write the shape library file to the disk. This can happen if:
- The disk containing your user profile is full.
- The library file is locked by another process (antivirus scan, backup or synchronization software).
- The disk has a hardware or file system error.

The shape libraries folder is located at:
- Windows: `%LOCALAPPDATA%\Vista\collections`
- Linux: `~/.local/share/Vista/collections`

## Solutions

1. Free up disk space on the drive containing your user profile.
2. Wait a few moments for any antivirus scan or synchronization to finish, then retry the download.
3. If the problem persists, restart Vista and retry.
4. Check the disk for errors with your operating system tools.
