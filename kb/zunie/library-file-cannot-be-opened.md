---
iacontent: true
appliesTo:
  - Zunie for Linux
  - Zunie for Windows
---

# Zunie refuses to open a library file

## Symptoms

In **settings** > **about**, you click **load…** or **new…** next to **DATABASE** and pick a file.
Zunie does not restart, and one of the following messages appears under the **DATABASE** line:

* "This file is not a Zunie library."
* "This library comes from a newer version of Zunie."
* "This file cannot be read."
* "A file with this name exists and is not a Zunie library: choose another name."

## Causes

Before switching, Zunie opens the chosen file in read-only mode and checks that it is a library it can use. The file is never modified during this check.

| Message | Cause |
|---|---|
| This file is not a Zunie library. | The file is not a database, or it is a database created by another application. Zunie expects to find its own tables for tracks, folders and playlists. |
| This library comes from a newer version of Zunie. | The library was created or updated by a more recent version of Zunie. Its format is newer than the one your version knows. |
| This file cannot be read. | The file no longer exists, you do not have permission to read it, or it is damaged. This message also appears with **new…** when Zunie cannot create a file at the chosen location. |
| A file with this name exists and is not a Zunie library: choose another name. | With **new…**, you picked the name of an existing file that is not a Zunie library. Zunie never overwrites an existing file. |

## Solutions

* **Not a Zunie library**: make sure you selected the right file. Zunie library files are created by Zunie, for example `zunie.db` (see [Where Zunie stores your library](where-zunie-stores-your-library.md)).
* **Newer version**: update Zunie to the latest version from the [Coho Apps Download Center](https://dlc.coho-apps.dev/product/zunie), then try again.
* **Cannot be read**:
  1. Check that the file still exists at that location and that your user account can read and write it.
  2. If the file is on a removable or network drive, make sure the drive is connected.
  3. With **new…**, choose a folder where you are allowed to create files, such as a folder in your home directory.
  4. If the file is damaged, restore it from a backup.
* **A file with this name exists**: type a different file name, or choose another folder.

> [!TIP]
> When Zunie updates to a newer version, it upgrades library files automatically the first time it opens them. After that, older versions of Zunie can no longer open these files. Keep a [backup of your library file](where-zunie-stores-your-library.md#back-up-your-library) before you try a new version.
