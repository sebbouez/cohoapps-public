---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 2000 - Unable to open the file: specified file does not exist or was moved.

## Symptoms

You encounter the error message "[2000] Unable to open the file: specified file does not exist or was moved." when attempting to open a document in Vista using `OpenFileCommand` or from recent files.

## Causes

1. The target file has been deleted, renamed, or moved to another directory or external drive.
2. The file path stored in recent files or passed via command line arguments is no longer valid.
3. The network share or external drive hosting the file is disconnected or offline.

## Solutions

1. Verify that the file exists at the specified location using your system file manager.
2. If the file was moved or renamed, locate it and open it directly using **File > Open**.
3. If the file is on a network drive or external device, ensure the drive is properly connected and accessible.
