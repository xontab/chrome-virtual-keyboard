// Settings set by an administrator through Chrome policy (chrome.storage.managed, described by
// managed_schema.json) take priority over the user's own in chrome.storage.local. Shared by the
// content script, background, settings page and popup.
var vk_layoutNames = {
    en: "English (QWERTY)", cs: "Czech (QWERTY)", de: "German (QWERTZ)", es: "Spanish (QWERTY)", fr: "French (AZERTY)",
    hu: "Magyar (QWERTY)", it: "Italian (QWERTY)", kr: "Korean", no: "Norwegian (QWERTY)", pl: "Polish (QWERTY)",
    ru: "Russian (JCUKEN)", sl: "Slovenian (QWERTZ)", sw: "Swedish (QWERTY)", ta: "Tamil 99", ua: "Ukrainian (QWERTY)"
};

// Policy name -> the setting it controls, and its value as the string that setting is stored as.
var vk_policies = {
    KeyboardMode: { key: "keyboardEnabled", value: function (v) { return { auto: "true", toggle: "demand", off: "false" }[v]; } },
    Layouts: {
        key: "keyboardLayoutsList",
        value: function (v) {
            var layouts = v.filter(function (code, i) { return (vk_layoutNames[code] != undefined) && (v.indexOf(code) == i); });
            return layouts.length == 0 ? undefined : JSON.stringify(layouts.map(function (code) { return { value: code, name: vk_layoutNames[code] }; }));
        }
    },
    SmallKeyboard: { key: "smallKeyboard", value: String },
    KeyboardSizePercent: { key: "zoomLevel", value: function (v) { return String(v / 100); } },
    UrlKey: { key: "urlButton", value: String },
    CapsLock: { key: "capsLock", value: String },
    RepeatKeys: { key: "repeatLetters", value: String },
    KeepFieldInView: { key: "intelligentScroll", value: String },
    TouchScreenMode: { key: "touchEvents", value: String },
    ClickByHovering: { key: "autoTrigger", value: String },
    HoverDelayMs: { key: "autoTriggerAfter", value: function (v) { return String(v / 1000); } },
    ClickLinksByHovering: { key: "autoTriggerLinks", value: String },
    HardwareAcceleration: { key: "hardwareAcceleration", value: String },
    ScanIntervalMs: { key: "refreshTime", value: String }
};

// Calls back with the settings fixed by policy, e.g. { capsLock: "true" }; empty when there are none.
function vk_managedSettings(callback) {
    // Not available everywhere, e.g. in Electron.
    if (!chrome.storage.managed) {
        callback({});
        return;
    }
    chrome.storage.managed.get(null, function (policies) {
        var settings = {};
        if (!chrome.runtime.lastError && policies) {
            Object.keys(vk_policies).forEach(function (name) {
                if (policies[name] != undefined) {
                    var value = vk_policies[name].value(policies[name]);
                    if (value != undefined) {
                        settings[vk_policies[name].key] = value;
                    }
                }
            });
        }
        callback(settings);
    });
}

// Like chrome.storage.local.get, with policies applied over the user's settings. The callback's
// second argument holds the settings fixed by policy.
function vk_readSettings(keys, callback) {
    vk_managedSettings(function (managed) {
        chrome.storage.local.get(keys, function (items) {
            var wanted = keys == null ? null : [].concat(keys);
            Object.keys(managed).forEach(function (key) {
                if ((wanted == null) || (wanted.indexOf(key) >= 0)) {
                    items[key] = managed[key];
                }
            });
            // Users can still switch between the layouts the policy allows.
            if ((managed.keyboardLayoutsList != undefined) && ((wanted == null) || (wanted.indexOf("keyboardLayout1") >= 0))) {
                var allowed = JSON.parse(managed.keyboardLayoutsList).map(function (layout) { return layout.value; });
                if (allowed.indexOf(items.keyboardLayout1) < 0) {
                    items.keyboardLayout1 = allowed[0];
                }
            }
            callback(items, managed);
        });
    });
}

// The settings affected by a storage change; policy changes are reported by policy name.
function vk_changedSettings(changes, areaName) {
    if (areaName != "managed") {
        return areaName == "local" ? Object.keys(changes) : [];
    }
    var keys = [];
    Object.keys(changes).forEach(function (name) {
        if (vk_policies[name] != undefined) {
            keys.push(vk_policies[name].key);
            if (name == "Layouts") {
                keys.push("keyboardLayout1");
            }
        }
    });
    return keys;
}
