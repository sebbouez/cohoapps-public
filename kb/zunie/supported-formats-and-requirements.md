---
iacontent: true
appliesTo:
  - Zunie for Linux
  - Zunie for Windows
tags:
  - Zunie
  - Formats
  - Requirements
---

# Supported formats and system requirements

Zunie plays music, videos and streams with **libVLC**, the playback engine of the VLC media player. Pictures are displayed with Zunie's own image engine. This page lists the files Zunie adds to your library, and what your computer needs to run Zunie.

## Supported file formats

Zunie adds a file to your library when its extension is in the lists below. Files with other extensions are ignored, even if VLC could play them.

All these types are detected by default. To leave some of them out of your library, uncheck them in **settings** > **file types**, then click **rescan**. Files of an unchecked type are removed from your collection and your playlists, and stay untouched on your disk.

### Music

| Extensions | Common name |
|---|---|
| `.mp3` | MP3 |
| `.flac` | FLAC |
| `.ogg`, `.oga` | Ogg Vorbis |
| `.opus` | Opus |
| `.m4a`, `.aac`, `.alac` | AAC and Apple Lossless (ALAC) |
| `.wav` | WAV |
| `.aiff`, `.aif` | AIFF |
| `.wma` | Windows Media Audio |
| `.ape` | Monkey's Audio |
| `.wv` | WavPack |
| `.mka` | Matroska audio |
| `.mpc` | Musepack |

Zunie reads the usual tags (title, artist, album artist, album, track and disc numbers, genre, year) and the cover art embedded in the file. When a file has no embedded cover, Zunie looks for an image named `cover`, `folder`, `front`, `album` or `albumart` (`.jpg`, `.jpeg`, `.png` or `.webp`) in the same folder.

When a tag is missing, Zunie fills the gap: the file name becomes the title (without a leading track number), and the folder name becomes the album.

### Videos

`.mp4`, `.m4v`, `.mkv`, `.webm`, `.avi`, `.mov`, `.wmv`, `.mpg`, `.mpeg`, `.ts`, `.m2ts`, `.ogv`, `.flv`, `.3gp`

Subtitle files placed next to a video are not loaded automatically.

### Pictures

`.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.bmp`, `.heic`, `.heif`, `.hif`

HEIC and HEIF pictures, such as photos taken with many smartphones, need an extra component on your system (see the requirements below). Without it, these pictures are not shown.

### Web radios and streams

* Stream addresses must start with `http://` or `https://`.
* Playlist files `.m3u`, `.m3u8` and `.pls` can be used to add streams with **add a stream** in the **streams** space. Zunie adds each stream listed in the playlist.
* The audio format of a stream is handled by libVLC, so most web radio formats (MP3, AAC, Ogg, HLS) work.

> [!NOTE]
> A supported extension does not guarantee that a file plays. A damaged file, or a file using a rare codec that your libVLC installation does not provide, appears as **unreadable** in the scan summary or shows an error when you play it. See [A media file or stream does not play](playback-error.md).

## System requirements

# [Linux](#tab/linux)

* A 64-bit PC (x86-64).
* A recent Debian-based distribution, such as Debian 12 or later, or Ubuntu 22.04 or later (GNU C library 2.34 or later).
* A graphical desktop (X11, or Wayland with XWayland) with OpenGL.
* **libVLC 3**: the `libvlc5` and `vlc-plugin-base` packages.
* Recommended: `vlc-plugin-video-output`, and `libheif1` for HEIC and HEIF pictures.

When you install the Zunie Debian package, the required packages are installed automatically. Recommended packages are installed too, unless your system is set up to skip them. To install them yourself:

```bash
sudo apt install libvlc5 vlc-plugin-base vlc-plugin-video-output libheif1
```

# [Windows](#tab/windows)

* A 64-bit PC (x64).
* Windows 10 version 1903 or later, or Windows 11.
* HEIC and HEIF pictures use the decoder built into Windows. If they do not appear, install the **HEIF Image Extensions** from the Microsoft Store.

---

### Internet connection

Zunie works offline for your own music, videos and pictures. An internet connection is only needed for:

* web radios and streams,
* the radio directory (your favorite radios stay available offline),
* online artist information (photo and biography), which you can turn off in **settings** > **privacy**.

## Check your libVLC version

Open **settings**, then click **about** in the list of categories on the left. The **AUDIO ENGINE** line shows the libVLC version Zunie is using.
