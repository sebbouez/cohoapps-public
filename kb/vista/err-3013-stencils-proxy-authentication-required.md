---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 3013 - Your proxy server requires authentication to access the repository.

## Symptoms

You encounter the following error message: "[3013] Your proxy server requires authentication to access the repository."
when loading or downloading shape libraries in the shape libraries manager (**Tools** > **Manage shape libraries**).

## Causes

Your network uses a proxy server that requires a user name and password, and Vista is not authenticated with it.

## Solutions

1. Restart Vista: when a proxy requiring authentication is detected at startup, Vista asks for your proxy credentials.
2. Enter the credentials provided by your network administrator.
3. Open the shape libraries manager again and click **Refresh**.
4. If the problem persists, contact your network administrator to allow access to the repository address.
