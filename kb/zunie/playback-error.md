---
iacontent: true
appliesTo:
  - Zunie for Linux
  - Zunie for Windows
---

# A media file or stream does not play

## Symptoms

When you play a track, a video, a web radio or a stream, playback stops and Zunie shows the message "this media doesn't work", with one of the following explanations:

* "The file cannot be found. It may have been moved or deleted, or its network share is disconnected."
* "Nothing came through in time. The server may be offline, the address may have changed, or the connection is too slow."
* "The stream could not be opened. Check the address and your connection."
* "Zunie cannot read this file. Its format may not be supported, or the file may be damaged."

The message also shows the **FILE** path or the stream **ADDRESS** concerned, with a **retry** button.

Click **retry** to try again, or **ok** to close the message. For a video, **ok** also closes the video player.

## Causes

| Message | Cause |
|---|---|
| The file cannot be found. | The file is no longer at the location saved in your library. It was moved, renamed or deleted, or it is on a drive or network share that is not connected. |
| Nothing came through in time. | Zunie received no sound within the time limit: **15 seconds** for a stream, **30 seconds** for a file. The server is offline or overloaded, the address has changed, or the connection is too slow. |
| The stream could not be opened. | The server refused the connection or could not be found, or the address is wrong. Zunie only plays stream addresses that start with `http://` or `https://`. |
| Zunie cannot read this file. | The file is damaged, or it uses a format or codec that libVLC cannot decode on your computer. For a video, this message also appears when the video ends without a single image being shown. |

> [!NOTE]
> Some streams have backup addresses. When the main address does not answer, Zunie automatically tries the backup addresses one after the other before it shows an error.

## Solutions

### The file cannot be found

1. If the file is on an external drive or a NAS, connect it, then click **retry**.
2. If you moved or renamed the file, click **rescan** in **settings** > **folders**. Zunie removes the old entry and adds the file at its new location.

> [!WARNING]
> A moved file is a new file for Zunie: its play count and listening history stay with the old entry, which disappears at the next scan. Liked songs and playlists also need to be set again for the moved file.

### Nothing came through in time, or the stream could not be opened

1. Check your internet connection, then click **retry**.
2. Try again later: web radios are sometimes offline for maintenance.
3. For a stream from the **streams** space, check its address in a web browser or in VLC. If the address has changed, delete the stream, then add it again with **add a stream** and the new address.
4. For a file on a slow network share, copy it to a local disk and play it from there.

### Zunie cannot read this file

1. Try to play the file in VLC. If VLC cannot play it either, the file is probably damaged: replace it with a good copy.
2. On Linux, make sure the libVLC plugins are installed (see [Supported formats and system requirements](supported-formats-and-requirements.md)).
3. If VLC plays the file but Zunie does not, open the logs (see [How to access Zunie logs](how-to-access-logs.md)) and include the most recent log file when you report the problem.
