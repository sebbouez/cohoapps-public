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

# How Memories stores your listening history

[Memories](../../zunie/memories.md) shows your listening time, your favorite artists and tracks, and when you listen. All these figures are calculated on your computer from a simple history of what you played. This page explains what this history contains and where it is kept.

## Where the history is kept

The history is saved in your library file, the same file that holds your collection and playlists (see [Where Zunie stores your library](where-zunie-stores-your-library.md)).

* Nothing is sent over the internet. Memories works fully offline.
* Each library file has its own history. If you switch to another library file, Memories shows the history of that file only.

## When a play is recorded

| What you play | Recorded after |
|---|---|
| A track from your library | 30 seconds of playback, or half of the track if it is shorter than one minute. |
| A web radio or a stream | 30 seconds of listening. |
| A video | 30 seconds of viewing. |

A track you skip after a few seconds is not recorded, so it does not count in your stats.

## What each entry contains

For a **track from your library**, Zunie records:

* which track it is,
* the date and time you started it,
* how long you actually listened,
* where you played it from, when it was a room or a stream.

For a **radio, a stream or a video**, Zunie records:

* its name, a second line (such as the artist or the collection) and its artwork,
* the date and time you started it,
* how long you actually listened or watched.

The listening time only counts normal playback. Jumping forward in a track does not add the skipped part to your listening time. Zunie updates this time regularly while you listen, so an interrupted session still counts.

Zunie also keeps a **play count** and a **last played** date for each track, and the position where you stopped each video.

## How Memories uses the history

Memories reads the history of the period you choose (week, month, year or all time) and calculates the statistics when you open it:

* **Listening time** adds up the time spent on tracks, radios and streams. Videos are counted separately.
* **Top artists, tracks and albums** come from the tracks of your library.
* **Calendar and busiest day** use the local date and time of each play.
* **Discoveries** are tracks you played for the first time during the period.

Because statistics are calculated from your own history, they start building from your first plays in Zunie. Older listening from other players is not imported.

## Turning Memories off, and clearing the history

* Clearing **Show memories** in **settings** > **privacy** only hides the **memories** tab and the notes on album and artist pages. Zunie keeps recording, so your stats are complete if you turn it back on.
* **clear listening history** in **settings** > **privacy** deletes the history for good. See [How to clear your listening history](how-to-clear-listening-history.md).

> [!NOTE]
> If you remove a folder from **settings** > **folders**, the tracks of that folder are removed from the library, together with their history. Their plays no longer appear in Memories.
