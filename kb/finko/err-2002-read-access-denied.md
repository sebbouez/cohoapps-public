---
iacontent: true
appliesTo:
  - Finko for Linux
  - Finko for Windows
---

# Error 2002 - Access denied when reading file or opening directory.

## Symptoms

You encounter the following error message: "Access denied when reading file or opening directory. (Code 2002)"
in Finko when opening a `.finko` database file.

## Causes

Finko lacks read access permissions for the target file or its directory.
Common causes include:
- Operating system file permissions restrict your user account from reading the file.
- The file or parent folder is owned by another user or elevated root account.
- Security software or access control policies (e.g. SELinux, AppArmor) block file access.

## Solutions

1. Check the file permissions using your operating system's file manager or terminal.
2. On Linux, run `chmod +r <filename>` or adjust folder access rights.
3. On Windows, open file Properties > Security tab and ensure your user account has Read permissions.
4. Launch Finko with appropriate user permissions.
