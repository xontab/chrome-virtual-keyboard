Virtual Keyboard for Google Chrome&trade;
=========================================

[![Available in the Chrome Web Store](https://img.shields.io/badge/Available%20in%20the-Chrome%20Web%20Store-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/pflmllfnnabikmfkkaddkoolinlfninn)
[![More apps by xonTAB](https://img.shields.io/badge/More%20apps%20by-xonTAB-20509F?style=for-the-badge)](https://apps.xontab.com/?from=github)

## About
Virtual Keyboard for Google Chrome&trade; pops up automatically when you tap a text field, and disappears again once it's no longer needed.

It's made for touch screen devices, kiosks and info points, and works like the on-screen keyboard on a phone or tablet.

<img src="store/screenshot-1-rich-text-1280x800.png" alt="Virtual Keyboard typing into a rich text editor" />

## Features
* Types into normal text fields, rich text editors (Quill, CKEditor 5, TinyMCE, ProseMirror / Tiptap, Lexical and other `contenteditable` editors) and fields inside frames, including frames from other sites
* Works with framework-bound fields (Vue, React, Ionic), which receive real input events
* Full-width keyboard or a small floating keyboard you can drag anywhere
* Number pad for phone and number fields, and a numbers and symbols panel
* 15 layouts, switchable from the keyboard
* Auto, toggle or off keyboard modes, from the toolbar button or the settings page
* Keeps the field you're typing in above the keyboard, including inside dialogs
* Optional URL bar for kiosk mode, and a close button on the settings page
* Settings page with a live keyboard preview, light and dark themes
* Settings can be managed by administrators with Chrome policies, see [POLICIES.md](POLICIES.md)

For more details visit: https://apps.xontab.com/VirtualKeyboard/

## For website developers
Choose how the keyboard behaves for a field with the `data-virtual-keyboard` attribute:

```html
<input data-virtual-keyboard="off">

<form data-virtual-keyboard="toggle">
  <input>
  <input data-virtual-keyboard="auto">
</form>
```

| Value | What happens |
| --- | --- |
| `auto` | The keyboard opens when the field is tapped |
| `toggle` | A keyboard icon appears next to the field, and tapping it opens the keyboard. A keyboard that is already open stays open |
| `off` | The keyboard doesn't open for the field |

On a form or any other element it applies to every field inside, and the closest one to the field wins. It doesn't reach into frames, so set it in the frame's own page. Fields without it use the mode chosen in the extension.

The attribute can't turn the keyboard on for someone who has switched it off.

## Electron
The keyboard works in Electron without the background service worker: settings are read straight from `chrome.storage.local`. Typing into fields inside frames needs the background worker, so it isn't available there.

## Future versions
Planned features are:
* More keyboard layouts
* More developer options

You can also suggest new features: https://apps.xontab.com/Suggest/VirtualKeyboard/

## Privacy
Virtual Keyboard does not collect or send anything you type. See the [privacy policy](PRIVACY.md).

## Releasing
1. Bump `version` in `manifest.json` and commit.
2. Push a matching tag, e.g. `git tag v2.0.1 && git push origin v2.0.1`.

The [publish workflow](.github/workflows/publish.yml) then builds the package with `build.sh`, uploads and publishes it to the Chrome Web Store, and creates the GitHub release. It needs the repository secrets `CLIENT_ID`, `CLIENT_SECRET`, `REFRESH_TOKEN` and `PUBLISHER_ID` (Chrome Web Store API credentials). To build the package locally, run `./build.sh`.
