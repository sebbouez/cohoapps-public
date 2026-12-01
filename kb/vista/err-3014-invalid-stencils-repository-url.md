---
iacontent: true
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# Error 3014 - The repository address is not valid. Only https:// addresses are supported.

## Symptoms

You encounter the following error message: "[3014] The repository address is not valid. Only https:// addresses are supported."
in the **Available online** tab of the shape libraries manager (**Tools** > **Manage shape libraries**).

## Causes

The address of the selected repository is malformed or does not use the secure `https://` protocol. For security reasons, Vista only downloads shape libraries over HTTPS.

## Solutions

1. Open **Application settings** > **Repositories**.
2. Remove the invalid repository from the list.
3. Add it again with a complete address starting with `https://`.
