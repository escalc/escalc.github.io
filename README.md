# EsCalc Web
Multilingual voice calculator and unit converter. Open https://escalc.github.io/ without registration or ads.

## Web v0.2.0 (and v0.1.0 calculator)
Port of the calculator and physical-unit conversion from the Android project. Six-row keypad, M/MC, undo, caret movement, history, square root, right-associative power, localized speech using Web Speech API, retro/modern display using the original snail control, keyboard entry, 16 physical conversion groups, BIN/DEC/HEX (signed 256-bit integers), ASCII 0–127. Calculator uses BigInt-based decimal operations rounded to 11 significant digits; square roots and fractional powers use approximate JavaScript math. PWA manifest and offline cache included. Voices, regional availability, and device installation depend on browser/OS.

Tap a result/history row to speak; long-press a history row to restore a historical expression (Shift+Enter with keyboard focus also works). No account, analytics or external API required for the current functions. Language, display style, speech setting stored locally. Calculations and history are in memory.

v0.2.0 adds all 11 Android motorcycle reference calculators, a static geometry comparison requiring user measurements (not safe riding angles), clothing/shoe/glove reference sizing, 18 spoken animal cards, currency reference conversion via Frankfurter v2 (currency codes only, dated cached rates), existing original approximate bitmap digits, and localized unit names. New advanced forms follow the Android Japanese/English fallback. Device speech, API connectivity and offline installation still require live verification.

## Publish
Settings → Pages → Deploy from a branch → main → / (root) → Save.

## Automatic updates (v0.2.2)
Checks version.json at startup, foreground resume, reconnection, and every 60 seconds while visible. Reload after 4 seconds idle, preserving current calculation and screen data in sessionStorage. Service worker precaches versioned shell and applies updates automatically; version.json is always network-only. On future releases bump the HTML version, versioned script URLs, service-worker VERSION, and version.json together. Browser/PWA update behavior needs device verification.

## Calculator layout (v0.2.3)
Matches the Android three independent panels: scrollable history with two-line entries, a white expression editor (horizontal swipes move the caret in 12-pixel steps), and a separate numeric display. Tap a history entry to speak, hold for 500 ms to recall. Vertical scrolling does not select an entry.

## Compact layout (v0.2.4)
Portrait keypad rows are 55 CSS pixels, matching the 55dp Android key height; numeric panel is reduced to 78px (68px in compact viewports). Tap EsCalc ⓘ to see the version and GitHub link. The speaker button toggles spoken output; update notifications are transient and do not take layout space. Landscape retains flexible key heights. The green history panel flexes with the available viewport and becomes independently scrollable, preserving the keypad height. Extremely short portrait viewports may still need page scrolling to preserve key size.

## v0.2.5
Updated web launcher icons (192 and 512 px PNG) with a large WEB label; installed app name remains EsCalc. Also fixes localized decimal separators in history expressions with multiple decimal numbers.

## v0.2.6
Launcher icon WEB label moved below the calculator keys.

## v0.2.7
Full-bleed mint launcher art with a separate maskable Android icon. WEB stays below the keys. Previously installed icons may require reinstalling their shortcut.

## v0.2.23

Extend speech to bike, clothing, unit and currency conversion screens: tap input fields to hear label/current value, read full values on user input, announce selected items and mode tabs, read result labels with values, and tap notes/help to hear their text. BIN/HEX field digits are spelled individually. Respect mute and selected regional voice, and avoid automatic reading of recalculated outputs. Other calculator behavior is unchanged.

## v0.2.22

Read the selected language name on every selection, including reselecting the current language. When the regional voice changes, read its country name using the newly chosen voice. Respect mute; the explicit preview remains available.

## v0.2.21

Keep the Voice shortcut immediately to the right of the language selection, so users can change the current language’s regional voice directly as well as by reselecting their language.

## v0.2.20

Replace the native language dropdown interaction with an accessible app-controlled language list, so selecting the current language again opens voice settings without switching languages first. Keep the original Voice button during the trial. Browser language defaults and native labels are unchanged.

## v0.2.19

Trial UI: changing the display language immediately opens the voice region dialog. Keep the existing Voice button as a fallback until the flow is verified on actual devices. Normalize underscore locale tags and display region names in the chosen UI language, never OS-localized voice names. Number same-region voices for differentiation; place available voices ahead of disabled regions.

## v0.2.18

Add Brazilian Portuguese UI (all translation keys), restoring eight display languages. A separate Voice dialog lists actual browser-reported voices for the chosen language, with unavailable priority regions disabled. Spanish prioritizes Peru and neighboring countries after the browser's matching regional preference; Brazilian Portuguese prioritizes Brazil. Preview reads 1234.56 using the selected real voice. Store choices separately by UI language; do not silently substitute an explicitly selected unavailable voice. No dialect-flavored speech is added.

## v0.2.17

Match Android keypad speech: each digit reads the full current numeric entry rather than the individual key. Rapid presses interrupt earlier utterances, leaving the completed number as the last utterance. Memory recall reads both its cue and value. Other screens are unchanged.

## v0.2.16

Seven UI language choices in their own scripts: Japanese, English, German, French, Spanish, Korean and Traditional Chinese. On first launch, use the browser’s first supported preferred language; otherwise English. Retain a manual choice and migrate old supported regional variants. Localize the motorcycle, clothing, currency, unit notes, compact-window controls and update status for all seven languages. The browser translation opt-out remains in place.

## v0.2.15

The compact window now offers a Normal button (通常窓), distinct from calculation UNDO. For same-origin script-opened windows, calculator expression, result, history, memory and undo state are copied into the popup and back to its opener. When the original window cannot be accessed, retain the current state and switch to normal layout without closing it. Disable browser automatic translation hints so EsCalc's own language selection controls UI text.

## v0.2.14

Hide the Compact button inside the compact window, removing the manual width-fit action and its browser restriction alert. Retain automatic width adjustment when the user changes window height, subject to browser limits.

## v0.2.13

Only a real script-opened popup shows Fit width. Installed standalone PWA windows and regular tabs with a stale compact URL return to the normal Compact button. Direct width-fit clicks show success or the existing browser-restriction notice rather than doing nothing silently.

## v0.2.12

Replace the redundant top-bar BIN/HEX shortcut with a clearly labeled desktop compact-window button. In compact mode it requests a width fit directly. Mobile hides the shortcut. BIN/DEC/HEX and ASCII converters remain in Units.

## v0.2.11

When a script-opened compact window changes height, request a matching outer width after a short debounce so the calculator preserves its original 1:2 aspect ratio without widening. Chrome or another browser may clamp or reject the request. Ordinary tabs and independently opened installed app windows are not resized.

## v0.2.10

Restore the 390 × 780 phone aspect ratio at every desktop width. The compact popup requests exactly the calculator's current displayed dimensions, with no exterior layout margin; browser minimum window sizes and chrome remain outside the application's control. The existing browser or installed PWA window is not forcibly resized.

## v0.2.9

PC windows up to 640 CSS pixels wide now fill the entire content area with the calculator, without exterior margins. Wide windows retain the centered phone layout. About EsCalc offers a compact popup window sized to the available desktop height when the browser permits it. Browser chrome and OS window restrictions still apply.

## v0.2.8
Desktop browsers keep a centered 390 × 780 CSS-pixel phone-layout surface with six keypad rows and adaptive history. It automatically scales down with the browser viewport, fitting the full calculator under ordinary PC window sizes; the physical screen and browser UI zoom are not changed. Unit and reference forms retain scrolling when needed. Mobile layout stays responsive. Legacy browsers without CSS zoom use a transform fallback.
