---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 3030 - The shape library could not be downloaded.

## Symptoms

You encounter the following error message: "[3030] The shape library could not be downloaded."
when downloading or updating a shape library in the shape libraries manager (**Tools** > **Manage shape libraries**).

## Causes

The libraries index was loaded, but the download of the library file failed. This can happen if:
- The internet connection was interrupted during the download.
- The download took too long and was cancelled (slow connection).
- The library file referenced by the index does not exist on the repository (it was renamed, moved or deleted).
- A firewall or proxy blocked the download.

## Solutions

1. Check your internet connection and retry the download.
2. Click **Refresh** to reload the libraries index, in case the repository was updated in the meantime.
3. Check your firewall or proxy settings to allow downloads from the repository address.
4. If the error always occurs for the same library, contact the repository owner: the index probably references a missing file.
