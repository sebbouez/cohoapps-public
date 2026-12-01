---
iacontent: true
appliesTo:
  - Zunie for Linux
  - Zunie for Windows
tags:
  - Zunie
  - Memories
  - Privacy
---

# How to clear your listening history

Zunie keeps a history of what you play, on your computer only. This history powers [Memories](../../zunie/memories.md), the recent plays on the home screen and the play counts in your library. You can hide Memories at any time, or erase the whole history.

## What Zunie records

| What you play | When it is recorded |
|---|---|
| A track from your library | After 30 seconds of playback, or after half of the track for short tracks. |
| A web radio or a stream | After 30 seconds of listening. Zunie keeps its name, its artwork and how long you listened. |
| A video | After 30 seconds of viewing. Zunie also remembers where you stopped, so you can resume it later. |

The history is stored in your library file (see [Where Zunie stores your library](where-zunie-stores-your-library.md)). It is never sent over the internet.

## Hide Memories without deleting anything

1. Click **settings** in the top navigation bar.
2. In the list of categories on the left, click **privacy**.
3. In the **memories** section, clear the **Show memories** check box.

The **memories** tab and the notes on album and artist pages disappear. Zunie keeps recording your listening history, so your stats are complete again as soon as you select the check box.

## Clear the listening history

1. Click **settings** in the top navigation bar.
2. In the list of categories on the left, click **privacy**.
3. In the **listening history** section, click **clear listening history**.
4. Read the confirmation message, then click **clear**.

When the operation is done, the message **Your listening history has been cleared.** appears under the button.

### What is deleted

* The history of every track, radio, stream and video you played.
* Play counts and last played dates of your tracks.
* The recent plays shown on the home screen.
* All **memories** statistics.
* The resume positions of your videos.

### What is kept

* Your liked songs.
* Your playlists.
* Your rooms.
* Your folders, your collection and your preferences.

> [!WARNING]
> Clearing the listening history cannot be undone. If you might want your history back later, [back up your library file](where-zunie-stores-your-library.md#back-up-your-library) first.

> [!NOTE]
> After deleting the history, Zunie compacts the library file, so the deleted entries do not remain anywhere inside the file. On a large library this can take a few seconds.

## If the history cannot be cleared

If the message **The listening history could not be cleared. See the log for details.** appears:

1. Make sure the library file is not read-only and that your disk is not full. Compacting the file temporarily needs at least as much free space as the size of the library file.
2. Restart Zunie and try again.
3. If the problem persists, click **open folder** next to **LOGS** in **settings** > **about**, and include the most recent log file when you report the problem.

## Other ways to start from a clean history

* Create a new, empty library with **new…** (see [How to use another library file](how-to-use-another-library-file.md)). Your current library and its history are kept unchanged in the old file.
* Removing a folder from **settings** > **folders** also removes the tracks of that folder, together with their history.
