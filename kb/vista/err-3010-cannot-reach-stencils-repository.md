---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 3010 - Unable to reach the shape libraries repository. Please check your internet connection.

## Symptoms

You encounter the following error message: "[3010] Unable to reach the shape libraries repository. Please check your internet connection."
in the **Available online** tab of the shape libraries manager (**Tools** > **Manage shape libraries**).

## Causes

Vista could not download the libraries index from the selected repository. This can happen if:
- Your computer does not have an active internet connection.
- A firewall or security software is blocking outgoing network requests from Vista.
- A proxy server blocks access to the repository.
- The repository server did not respond in time, or is experiencing a temporary outage.

## Solutions

1. Check your internet connection.
2. Open the repository address in your web browser to verify that it is reachable. 
3. Check your firewall or proxy settings to allow outbound HTTPS connections for Vista.
4. Click the **Refresh** button in the shape libraries manager once network connectivity is restored.
