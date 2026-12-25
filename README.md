# EsCalc Web
Multilingual voice calculator and unit converter. Open https://escalc.github.io/ without registration or ads.

## Web v0.1.0
Port of the calculator and physical-unit conversion from the Android project. Six-row keypad, M/MC, undo, caret movement, history, square root, right-associative power, localized speech using Web Speech API, retro/modern display using the original snail control, keyboard entry, 16 physical conversion groups, BIN/DEC/HEX (signed 256-bit integers), ASCII 0–127. Calculator uses BigInt-based decimal operations rounded to 11 significant digits; square roots and fractional powers use approximate JavaScript math. PWA manifest and offline cache included. Voices, regional availability, and device installation depend on browser/OS.

Tap a result/history row to speak; tap the pencil to restore a historical expression. No account, analytics or external API required for the current functions. Language, display style, speech setting stored locally. Calculations and history are in memory.

Not yet migrated: motorcycle tools, apparel, animals, currency rates, exact Android bitmap font, complete localized unit names. Browser/device speech and offline install need live verification.

## Publish
Settings → Pages → Deploy from a branch → main → / (root) → Save.
