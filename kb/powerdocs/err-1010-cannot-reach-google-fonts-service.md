---
iacontent: true
appliesTo:
  - PowerDocs for Linux
  - PowerDocs for Windows
---

# Error 1010 - Unable to reach Google Fonts service. Please check your internet connection.

## Symptoms

You encounter the following error message: "Unable to reach Google Fonts service. Please check your internet connection.
(Code 1010)"
in PowerDocs when opening or refreshing the Google Fonts catalog.

## Causes

The Google Fonts online metadata service is unavailable or unreachable. This can happen if:

- Your computer does not have an active internet connection.
- A firewall or security software is blocking outgoing network requests to `fonts.google.com`.
- A proxy server requires authentication or blocks remote web calls.
- The Google Fonts servers are experiencing temporary outages or maintenance.

## Solutions

1. Check your internet connection to ensure your network interface is active.
2. Verify that `fonts.google.com` is accessible from your web browser.
3. Check firewall or proxy settings to allow outbound connections for PowerDocs.
4. Retry clicking the **Refresh** button in the Google Fonts manager once network connectivity is restored.
