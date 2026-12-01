---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 2001 - Access denied: insufficient permissions to access this file.

## Symptoms

You encounter the error message "[2001] Access denied: insufficient permissions to access this file." when trying to open a document in Vista.

## Causes

1. Your operating system user account does not have read permissions for the target file or its containing folder.
2. The file is owned by another user or administrator account.
3. Security policies or file attributes block access to the file.

## Solutions

1. Check file permissions in your system file manager and ensure your user account has read permissions.
2. On Linux, check ownership using `ls -l` and grant read permissions using `chmod +r <file>` or `chown`.
3. On Windows, open file Properties > Security tab and grant your user account Read permissions.
4. Run Vista with an account that has permission to access the file.

