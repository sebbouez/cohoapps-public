---
iacontent: true
appliesTo:
  - Zunie for Linux
  - Zunie for Windows
tags:
  - Zunie
  - Logs
  - Troubleshooting
---

# How to access Zunie logs

Zunie writes a log of what it does: when it starts and stops, what it finds while scanning your folders, and the errors it meets. When something goes wrong, the log usually explains why, and it is the first thing to send when you report a problem.

## Open the logs folder

1. Click **settings** in the top navigation bar.
2. In the list of categories on the left, click **about**.
3. The **LOGS** line shows where the log files are. Click **open folder** to open it in your file manager.

On Linux, the logs folder is:

```text
~/.local/share/zunie/logs/
```

On Windows, the logs folder is:

```text
%LOCALAPPDATA%\zunie\logs\
```

The **LOGS** line in the settings always shows the exact path.

## Files in the logs folder

| File | Content |
|---|---|
| `zunie-YYYYMMDD.log` | The main log, one file per day, for example `zunie-20261129.log`. |
| `startup.log` | A short record of each start and stop of Zunie. It is written even when Zunie fails before it can open its main log. |

Each line of the main log shows the date and time, a level (`INF` for information, `WRN` for warning, `ERR` for error, `FTL` for a fatal error) and the part of Zunie concerned, such as `scan`, `database`, `streams` or `video`.

A daily file is limited to 20 MB: past this size, Zunie starts a new file for the same day, such as `zunie-20261129_001.log`. Zunie keeps the **14 most recent log files**, which usually covers about two weeks, and deletes older ones automatically.

> [!NOTE]
> The messages in the log are currently written in French, whatever the language of the interface. File names, stream addresses and levels such as `ERR` still help you find what went wrong. Send the file as it is when you report a problem.

## What to look for

* Search for `ERR` or `WRN` around the time the problem happened.
* **Files missing from your library**: look for lines from `scan`. They name the files that could not be read and the folders that could not be reached.
* **Playback problems**: look for lines about playback that name the file or the stream address.
* **Zunie closed unexpectedly**: at the next start, Zunie writes a warning saying that the previous session ended abruptly. On Linux, you can then run `coredumpctl list zunie` to check whether the system recorded a crash.

## Get more details

By default, Zunie only records the most useful information. To record everything, start Zunie in detailed mode:

# [Command line option](#tab/cli)

```bash
zunie --verbose
```

# [Environment variable](#tab/env)

```bash
ZUNIE_LOG_LEVEL=Debug zunie
```

---

Detailed mode only applies to that launch. Logs get bigger in this mode, so use it only while you reproduce a problem.

## Before you share a log

Logs stay on your computer: Zunie never sends them anywhere. They can contain the paths and names of your media files and folders, and the addresses of the streams you play. Look through the file before you attach it to a support request, and remove anything you prefer to keep private.
