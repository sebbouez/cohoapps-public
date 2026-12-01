---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 1020 - Insufficient write permissions in destination directory.

## Symptoms

You encounter the following error message: "Insufficient write permissions in the destination font directory. (Code 1020)"
when attempting to download or store fonts in PowerDocs.

## Causes

PowerDocs lacks write permissions for the local font storage directory.
Common causes include:
- The local font cache folder has read-only file permissions.
- The directory is owned by another system user or root account.
- Security software or antivirus restrictions prevent writing files to the application data directory.

## Solutions

1. Ensure your operating system user account has full read/write access to the application data directory.
2. On Linux, run `chmod u+w` on your local font storage directory.
3. On Windows, check folder properties and adjust security permissions to allow write access.
4. Restart PowerDocs and try downloading the font again.
