---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 1030 - Error downloading font files.

## Symptoms

You encounter the following error message: "Error downloading font files. (Code 1030)"
when trying to download a selected Google Font family in PowerDocs.

## Causes

The application failed to retrieve one or more font binary files (`.ttf` / `.otf`) from Google Fonts servers.
Causes include:
- Transient network interruption while streaming font files.
- The font payload manifest returned an invalid or missing download link.
- HTTP request timeout during file transfer.

## Solutions

1. Verify your network connection stability.
2. Click **Download** again to retry downloading the font.
3. If the error persists, try downloading a different font family to determine if the issue is specific to a particular font.
