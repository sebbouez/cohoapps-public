---
iacontent: true
appliesTo:
  - Finko for Linux
  - Finko for Windows
---

# Error 2003 - The file format is invalid or corrupted.

## Symptoms

You encounter the following error message: "The file format is invalid or corrupted. (Code 2003)"
in Finko when trying to open a `.finko` file.

## Causes

The file could not be parsed as a valid SQLite database or Finko container.
Common causes include:
- The file is not a valid Finko file (e.g. an incompatible document or wrong file extension).
- The file was partially written, truncated, or corrupted due to an unexpected power outage or storage failure.
- The file was created by an incompatible or newer schema version.

## Solutions

1. Verify that the file selected is indeed a `.finko` database file.
2. If you have backup copies of your file (e.g. cloud backup, USB backup, or Time Machine/rsync), restore the most recent healthy copy.
3. Check the storage medium for disk corruption using filesystem repair tools (`fsck` or `chkdsk`).
