---
iacontent: true
appliesTo:
  - Finko for Linux
  - Finko for Windows
---

# Error 2004 - The password provided is incorrect.

## Symptoms

You encounter the following error message: "The password provided is incorrect. (Code 2004)"
in Finko when attempting to unlock and open an encrypted `.finko` file.

## Causes

Finko files protected with password encryption require the exact passphrase to decrypt the database key.
Common causes include:
- The entered password contains typos or incorrect casing (passwords are case-sensitive).
- Caps Lock or Num Lock is unintentionally enabled on your keyboard.
- An alternate keyboard layout (e.g. QWERTY vs AZERTY) is active.

## Solutions

1. Re-open the file and type your password carefully, verifying uppercase and lowercase characters.
2. Check your active keyboard layout and Caps Lock status.
3. Ensure you are using the password that was set when the file was encrypted.
