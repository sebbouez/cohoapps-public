---
iacontent: true
appliesTo:
  - Zunie for Linux
  - Zunie for Windows
---

# A stream cannot be added, or radios cannot be loaded

## Symptoms

In the **streams** space, when you add a stream with **add a stream**, or in the **radios** space, Zunie shows one of the following messages:

* "invalid address: it must start with http:// or https://"
* "the playlist contains no stream"
* "Unable to read this address. Check it and try again."
* "The Radio Browser directory cannot be reached. Please check your internet connection."
* "The radio list could not be loaded. See the log for details."

## Causes

The **streams** space contains the web streams you add yourself: the address of a web radio (Icecast or Shoutcast), of an HLS stream, or of a `.m3u`, `.m3u8` or `.pls` playlist. When you add a playlist, Zunie reads it and adds each stream it lists. The **radios** space uses the free Radio Browser directory on the internet.

### Streams

| Message | Cause |
|---|---|
| invalid address: it must start with http:// or https:// | The address you entered is not a web address. Zunie only accepts stream addresses that start with `http://` or `https://`. |
| the playlist contains no stream | The address points to a `.m3u`, `.m3u8` or `.pls` playlist, but Zunie found no stream address in it. |
| Unable to read this address | Zunie could not download the playlist: no internet connection, the server is down or too slow to answer, or the address is wrong. |

### Radios

| Message | Cause |
|---|---|
| The Radio Browser directory cannot be reached | Zunie cannot reach the online radio directory, usually because the computer is offline. |
| The radio list could not be loaded | The directory answered, but Zunie could not read its answer. The details are written to the log. |

## Solutions

1. Check the address: copy it again from the website of the radio, and make sure it starts with `http://` or `https://`.
2. Open the address in a web browser or in VLC. If it does not work there either, the stream or the playlist is no longer available: look for a new address on the website of the radio.
3. Check your internet connection, then click **add** again.
4. In the **radios** space, your favorite radios stay available offline. The rest of the directory comes back as soon as you are online.
5. If the radio list could not be loaded, try again later, and include the most recent log file if you report the problem (see [How to access Zunie logs](how-to-access-logs.md)).

If a stream is added but does not play, see [A media file or stream does not play](playback-error.md).
