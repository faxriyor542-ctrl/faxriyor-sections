# Faxriyor — remote sections kit

[O'zbekcha](./README_UZ.md) | [Русский](./README_RU.md) | **English**

This folder is the template of the public `faxriyor-sections` repository for the
Faxriyor extension. Put it into its own GitHub repository and enable
**GitHub Pages** (Settings → Pages → Branch: `main`, folder: `/ (root)`).

| File | Purpose |
|---|---|
| `faxriyor.json` | The main file the extension checks: sections, folders, settings. |
| `faxriyor-sdk.js` | The SDK section pages use to talk to the extension. |
| `aksiya.html` | A sample section (in Uzbek, Russian and English). |

## Connect

In the extension: **Control center → Updates** → link
`https://faxriyor542-ctrl.github.io/faxriyor-sections/faxriyor.json` → **Save**.

## Add a section

1. Create `xxx.html` (copy `aksiya.html`) and include `faxriyor-sdk.js`.
2. Add an entry to `faxriyor.json` → `"sections"` (`id`, `name`, `url`, `icon`, `accent`).
3. Commit and push. The section appears in the menu at the next check or after
   "Update now".

Changes to a section page show up immediately — it is reloaded every time it opens.

## SDK methods

| Method | What it does |
|---|---|
| `Faxriyor.library.list()` | List folders |
| `Faxriyor.library.addItems(folder, items)` | Add emoji / text / image links (the folder is created if missing) |
| `Faxriyor.library.removeItem(folder, itemId)` | Remove an item |
| `Faxriyor.library.setFolderActive(folder, true/false)` | Turn a folder on or off |
| `Faxriyor.library.setOptions({mode, imageCount, textCount})` | Library mode |
| `Faxriyor.snow.getSettings()` / `setSettings({...})` | Snow settings |
| `Faxriyor.snow.command('start' \| 'stop' \| 'burst' \| 'wind' \| 'clearEffects', params)` | Control the snow on the current site |
| `Faxriyor.storage.get()` / `set(obj)` | The section's own storage (512 KB) |
| `Faxriyor.apiKeys.get(name)` | An API key — only if `faxriyor.json` gives the section `"apiKeys": ["name"]` |
| `Faxriyor.ui.openTab(url)` / `ui.close()` | Open a new tab / close the section |

Full guide: `docs/FAXRIYOR.md` in the extension repository.

## Limitation

A section is a web page: its UI inside the menu and the actions above. If the
extension's own code changes (for example how snow is drawn on websites), a new
extension version is needed (through the Chrome Web Store it arrives automatically).
