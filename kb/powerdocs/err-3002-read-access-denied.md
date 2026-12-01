---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 3002 - Access denied when reading file or opening directory.

## Symptoms

You encounter the following error message: "Access denied. Insufficient permissions to read the file or open the directory. (Code 3002)"
in PowerDocs when opening a Markdown document or browsing directories.

## Causes

PowerDocs lacks read access permissions for the target file or directory.
Common causes include:
- Operating system file permissions restrict your user account from reading the file.
- The file or parent directory is owned by another user or elevated root account.
- Security software or mandatory access controls (e.g. SELinux, AppArmor) block file access.

## Solutions

1. Check the file permissions using your operating system's file manager or terminal.
2. On Linux, run `chmod +r <filename>` or adjust folder access permissions.
3. On Windows, open file Properties > Security tab and grant Read permissions to your user account.
4. Open PowerDocs with appropriate user privileges.
