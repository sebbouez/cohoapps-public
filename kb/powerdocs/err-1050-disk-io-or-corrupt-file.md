---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 1050 - Disk write error or corrupted font file.

## Symptoms

You encounter the following error message: "Disk write error or corrupted font file. (Code 1050)"
when saving downloaded font files to disk in PowerDocs.

## Causes

An I/O exception occurred while writing the font stream to disk.
Causes include:
- Insufficient disk space on the target drive.
- The storage drive was disconnected or encountered hardware I/O errors.
- The downloaded font payload is corrupted or incomplete.

## Solutions

1. Verify that your hard drive or storage partition has sufficient free space.
2. Check the health of your storage device.
3. Delete any partially downloaded font files in your cache directory and try downloading again.
