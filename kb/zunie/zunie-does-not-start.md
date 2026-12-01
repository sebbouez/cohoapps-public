---
iacontent: true
appliesTo:
  - Zunie for Linux
  - Zunie for Windows
---

# Zunie does not start or closes unexpectedly

## Symptoms

* You start Zunie and no window appears, or the window closes right away.
* Zunie closes on its own while you are using it.

## Causes

When it starts, Zunie first loads its playback engine (libVLC), then opens your library file. If one of these steps fails, Zunie cannot start. Common causes are:

* **libVLC is missing or incomplete.** On Linux, the `libvlc5` and `vlc-plugin-base` packages are not installed, or were removed after Zunie was installed.
* **The library file cannot be opened.** The disk is full, the file or its folder is read-only, the file is damaged, or it is on a drive that is not connected.
* **The library file cannot be upgraded.** After an update, Zunie upgrades your library file the first time it opens it. If this upgrade fails, Zunie stops to protect your data.
* **A crash in a system component**, for example in the graphics or audio driver.

## Solutions

1. **Check the logs.** Open the logs folder (`~/.local/share/zunie/logs/` on Linux, `%LOCALAPPDATA%\zunie\logs\` on Windows) and look at the end of `startup.log` and of the most recent `zunie-YYYYMMDD.log` file. Lines marked `FTL` or `ERR` explain why Zunie stopped. See [How to access Zunie logs](how-to-access-logs.md).
2. **Reinstall libVLC** (Linux):

   ```bash
   sudo apt install --reinstall libvlc5 vlc-plugin-base
   ```

3. **Check the library file.** Make sure there is free space on the disk, and that your user account can write to the library file and its folder (`~/.local/share/zunie/` by default on Linux, `%LOCALAPPDATA%\zunie\` on Windows).
4. **Start Zunie on an empty library** to find out whether your library file is the cause:

   ```bash
   zunie --db ~/zunie-test.db
   ```

   If Zunie starts this way, the problem comes from your usual library file. Restore it from a backup (see [Where Zunie stores your library](where-zunie-stores-your-library.md)), or keep the file aside and report the problem with your logs. Your usual library file is not modified by this test.
5. **Start Zunie from a terminal** to see error messages that appear before the log is opened:

   ```bash
   zunie --verbose
   ```

6. **If Zunie closed unexpectedly**, Zunie writes a warning about it in the log at the next start. On Linux, run `coredumpctl list zunie` to check whether the system recorded a crash, and include this information when you report the problem.

> [!TIP]
> If Zunie starts but shows a library other than yours, see [Zunie opens a different library than the one you chose](zunie-opens-another-library.md).
