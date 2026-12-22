# Expand Selected for Zotero

Zotero's "+" and "-" keys expand or collapse every item in the list. To expand or collapse only some items, select them and press the right or left arrow key. This plugin puts the same two actions into the context menu of the items list, for those who prefer the mouse.

## Installation

1. Download `zotero-expand-selected.xpi` from the [latest release](https://github.com/Santuzius/zotero-expand-selected/releases/latest).
2. In Zotero, open Tools → Plugins, click the gear icon and choose "Install Plugin From File…".

Works with Zotero 8 and later.

## Usage

Select one or more items, right-click and choose:

- **Expand Items**: shows the child rows of the selected items, such as attachments and notes, one level deep like the arrow key.
- **Collapse Items**: hides them again.

Each entry appears only when at least one selected item can be expanded or collapsed. The menu is in English and German, following Zotero's language.

## How it works

The entries call the same functions of the items list as the arrow keys, so they behave alike. They also work while annotations are selected. Disabling or removing the plugin takes the entries away.

## Building

```
./build.sh
```

writes `zotero-expand-selected.xpi` next to the script.

## License

MIT, see [LICENSE](LICENSE).
