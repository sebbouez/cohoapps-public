---
iacontent: true
appliesTo:
  - Zunie for Linux
  - Zunie for Windows
---

# Some files do not appear in your library

## Symptoms

* Some songs, albums, videos or pictures stored in your folders are not shown in Zunie.
* The scan summary in **settings** > **folders** ends with "… unreadable".
* An album appears under the wrong name, or under an unknown artist.

## Causes

| Cause | Details |
|---|---|
| The scan is not finished | Zunie adds files little by little while it scans. Large collections and network folders take longer. |
| The file type is not supported | Zunie only adds files with a supported extension. See [Supported formats and system requirements](supported-formats-and-requirements.md). |
| The file type is unchecked | In **settings** > **file types**, the type of the file is unchecked. Zunie no longer detects files of this type, and removes those already in your library at the next scan. |
| The folder was added with the wrong button | Music folders only add music files, video folders only video files, and picture folders only pictures. |
| The file or folder is hidden | Zunie skips hidden files and folders, and system files. |
| Access is denied | Zunie skips folders your user account is not allowed to open. |
| The file is unreadable | The file is damaged, or it took too long to read (more than 8 seconds for music, 10 seconds for a video), which often happens over a slow network. |
| The folder was unreachable | When a folder is unreachable during a scan, for example a disconnected NAS, Zunie skips it. Files added to it in the meantime only appear after the next scan. |
| Tags are missing or inconsistent | Files without tags use the file name as title and the folder name as album. Tracks without an artist are grouped under the unknown artist. |

## Solutions

1. Wait for the scan to finish, then check again.
2. In **settings** > **folders**, check that the folder is listed under the right type of media. If not, add it again with **add a music folder**, **add a video folder** or **add a pictures folder**.
3. In **settings** > **file types**, check that the type of the file is checked. If it is not, check it, then click **rescan**.
4. Click **rescan**. Unreadable files are tried again at each scan.
5. For network folders, check the connection, then click **rescan**. A wired connection helps for large collections.
6. If a file stays unreadable, try to open it in VLC. If VLC cannot play it either, replace it with a good copy.
7. For wrong names, fix the tags of the files, then click **rescan**. Zunie reads files again when their size or modification date changes.
8. To find the names of the files Zunie could not read, open the logs and search for lines from `scan` (see [How to access Zunie logs](how-to-access-logs.md)).

See also [How library indexing works](how-library-indexing-works.md).
