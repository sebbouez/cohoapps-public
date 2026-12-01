---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 3011 - This repository does not publish any shape libraries index.

## Symptoms

You encounter the following error message: "[3011] This repository does not publish any shape libraries index."
in the **Available online** tab of the shape libraries manager (**Tools** > **Manage shape libraries**).

## Causes

The repository was reached, but it does not contain an `index.json` file at its root. This can happen if:
- The repository address is incorrect (typo, wrong branch or wrong folder).
- The repository does not host shape libraries (it may host other kinds of content).
- The index file was moved or deleted by the repository owner.

## Solutions

1. Check the repository address in **Application settings** > **Repositories**. The address must point to the root of the repository, the folder containing `index.json`.
2. Open `<repository address>/index.json` in your web browser to check that the file exists.
3. Select another repository in the drop-down list, such as the official Vista repository.
4. If you manage the repository, publish an `index.json` file at its root.
