---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 3012 - The shape libraries index of this repository is invalid.

## Symptoms

You encounter the following error message: "[3012] The shape libraries index of this repository is invalid."
in the **Available online** tab of the shape libraries manager (**Tools** > **Manage shape libraries**).

## Causes

The `index.json` file of the repository was downloaded, but Vista cannot read it. This can happen if:
- The file contains a JSON syntax error.
- The file does not follow the expected structure (a `stencils` array).
- A proxy or captive portal returned a web page instead of the expected file.

## Solutions

1. Open `<repository address>/index.json` in your web browser and check that it displays a valid JSON document.
2. If you are on a public or corporate network that requires signing in through a web page, sign in and click **Refresh**.
3. If you manage the repository, validate the file with a JSON validator and check its structure.
4. Contact the repository owner if the problem persists.
