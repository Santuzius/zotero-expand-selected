// Adds "Expand Items" and "Collapse Items" to the context menu of the items list. They open or close the child rows of the selected items only, as the right and left arrow keys do with several items selected, while "+" and "-" act on the whole list.
//
// The entries call the item tree's own `expandSelectedRows` and `collapseSelectedRows`, so they behave exactly like the arrow keys. Each entry is shown only when at least one selected item can be expanded or collapsed.

const FTL = "expand-selected.ftl";
const MENU_ID = "expand-selected-item-menu";
const ICONS = "chrome://zotero/skin/16/universal/";

// The item tree of the window the menu belongs to.
function itemTree(context) {
	return context.menuElem?.ownerGlobal.ZoteroPane?.itemsView;
}

// Whether a selected row has children and is open (`open` true) or closed (`open` false).
function hasSelectedContainer(tree, open) {
	if (!tree) return false;
	for (const index of tree.selection.selected) {
		if (tree.isContainer(index) && !tree.isContainerEmpty(index) && tree.isContainerOpen(index) == open) return true;
	}
	return false;
}

function onMainWindowLoad({ window }) {
	window.MozXULElement.insertFTLIfNeeded(FTL);
}

function onMainWindowUnload({ window }) {
	window.document.querySelector(`link[href="${FTL}"]`)?.remove();
}

function startup({ id }) {
	Zotero.MenuManager.registerMenu({
		menuID: MENU_ID,
		pluginID: id,
		target: "main/library/item",
		menus: [
			{
				menuType: "menuitem",
				l10nID: "expand-selected-expand",
				icon: ICONS + "expand-all.svg",
				onShowing: (event, context) => context.setVisible(hasSelectedContainer(itemTree(context), false)),
				onCommand: (event, context) => itemTree(context)?.expandSelectedRows(),
			},
			{
				menuType: "menuitem",
				l10nID: "expand-selected-collapse",
				icon: ICONS + "collapse-others.svg",
				onShowing: (event, context) => context.setVisible(hasSelectedContainer(itemTree(context), true)),
				onCommand: (event, context) => itemTree(context)?.collapseSelectedRows(),
			},
		],
	});
	// Windows that were open before the plugin started get no onMainWindowLoad call.
	for (const window of Zotero.getMainWindows()) {
		onMainWindowLoad({ window });
	}
}

function shutdown(data, reason) {
	if (reason == APP_SHUTDOWN) return;
	// Zotero removes the menu entries of a plugin that shuts down by itself, so only the localisation links are left to remove.
	for (const window of Zotero.getMainWindows()) {
		onMainWindowUnload({ window });
	}
}

function install() {}
function uninstall() {}
