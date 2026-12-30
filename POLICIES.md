# Configuring Virtual Keyboard by policy

Administrators can set Virtual Keyboard's settings for all their users with Chrome policies, for example on kiosks and shared touch screens. It uses Chrome's [policies for extensions](https://www.chromium.org/administrators/configuring-policy-for-extensions/).

- A setting with a policy always wins over the user's own, and is shown as **Managed** and locked on the settings page and in the toolbar popup.
- Settings without a policy stay under the user's control.
- Changes apply to open pages without a reload. If the keyboard is open, most take effect once it closes.
- Removing a policy brings back the user's own setting.

Check what Chrome loaded at `chrome://policy`, under **Virtual Keyboard**. A value that doesn't match the table below is ignored.

The extension ID is `pflmllfnnabikmfkkaddkoolinlfninn`. If you install the extension another way than from the Chrome Web Store, use the ID shown on `chrome://extensions`.

## Policies

| Policy | Value | Description |
| --- | --- | --- |
| `KeyboardMode` | `auto`, `toggle`, `off` | auto: the keyboard opens when a text field is tapped. toggle: an icon next to the field opens it. off: the keyboard never opens. |
| `Layouts` | list of layout codes | Layouts users can switch between. The first one is the default. Codes: en, cs, de, es, fr, hu, it, kr, no, pl, ru, sl, sw, ta, ua. |
| `SmallKeyboard` | true / false | Use the small keyboard that can be dragged around the screen instead of the full-size one. |
| `KeyboardSizePercent` | number | Size of the full-size keyboard, from 30 to 180 percent. 0 fits it to the screen automatically. |
| `UrlKey` | true / false | Show a URL key that opens an address bar. |
| `CapsLock` | true / false | Shift stays on until it is tapped again, instead of for one letter. |
| `RepeatKeys` | true / false | Holding a key repeats it. |
| `KeepFieldInView` | true / false | Scroll the page so the field being typed in is not hidden behind the keyboard. |
| `TouchScreenMode` | true / false | Respond to touch events instead of mouse events. |
| `ClickByHovering` | true / false | Resting the pointer on a key or field clicks it. Needs TouchScreenMode to be false. |
| `HoverDelayMs` | number | How long the pointer has to rest before it clicks, in milliseconds (100 to 30000). |
| `ClickLinksByHovering` | true / false | Resting the pointer on a link clicks it. |
| `HardwareAcceleration` | true / false | Animate the keyboard with the graphics card. |
| `ScanIntervalMs` | number | How often pages are checked for new text fields, in milliseconds (100 to 5000). |

`Layouts` replaces the user's list. They can still switch between the layouts in it from the keyboard.

## Google Admin console

Under **Devices > Chrome > Apps & extensions**, select Virtual Keyboard and paste this into **Policy for extensions**:

```json
{
  "KeyboardMode": { "Value": "auto" },
  "Layouts": { "Value": ["en", "fr"] },
  "UrlKey": { "Value": false }
}
```

## Windows

Registry (or the equivalent Group Policy preference):

```reg
Windows Registry Editor Version 5.00

[HKEY_LOCAL_MACHINE\Software\Policies\Google\Chrome\3rdparty\extensions\pflmllfnnabikmfkkaddkoolinlfninn\policy]
"KeyboardMode"="auto"
"UrlKey"=dword:00000000

[HKEY_LOCAL_MACHINE\Software\Policies\Google\Chrome\3rdparty\extensions\pflmllfnnabikmfkkaddkoolinlfninn\policy\Layouts]
"1"="en"
"2"="fr"
```

For Microsoft Edge, use `Software\Policies\Microsoft\Edge` in place of `Software\Policies\Google\Chrome`.

## Linux

Create `/etc/opt/chrome/policies/managed/virtual-keyboard.json` (`/etc/chromium/policies/managed/` for Chromium):

```json
{
  "3rdparty": {
    "extensions": {
      "pflmllfnnabikmfkkaddkoolinlfninn": {
        "KeyboardMode": "auto",
        "Layouts": ["en", "fr"],
        "UrlKey": false
      }
    }
  }
}
```

## macOS

Deploy a configuration profile with your MDM for the preference domain `com.google.Chrome.extensions.pflmllfnnabikmfkkaddkoolinlfninn`:

```xml
<key>KeyboardMode</key>
<string>auto</string>
<key>Layouts</key>
<array>
  <string>en</string>
  <string>fr</string>
</array>
<key>UrlKey</key>
<false/>
```
