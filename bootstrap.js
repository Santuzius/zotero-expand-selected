// Adds "Expand Items" and "Collapse Items" to the context menu of the items list. They open or close the child rows of the selected items only, as the right and left arrow keys do with several items selected, while "+" and "-" act on the whole list.
//
// The entries call the item tree's own `expandSelectedRows` and `collapseSelectedRows`, so they behave exactly like the arrow keys. Each entry is shown only when at least one selected item can be expanded or collapsed.
//
// The entries are added to the popup directly instead of through `Zotero.MenuManager`, because Zotero skips rebuilding the plugin entries of this menu while annotations are selected and leaves stale entries without a command listener (zoteroPane.js, `buildItemContextMenu`, Zotero 8 to 10).

const FTL = "expand-selected.ftl";
const POPUP_ID = "zotero-itemmenu";
const SEPARATOR_ID = "expand-selected-separator";
const EXPAND_ID = "expand-selected-expand";
const COLLAPSE_ID = "expand-selected-collapse";

// Whether a selected row has children and is open (`open` true) or closed (`open` false).
function hasSelectedContainer(tree, open) {
	if (!tree) return false;
	for (const index of tree.selection.selected) {
		if (tree.isContainer(index) && !tree.isContainerEmpty(index) && tree.isContainerOpen(index) == open) return true;
	}
	return false;
}

function onPopupShowing(event) {
	// Submenus bubble their popupshowing events up to this popup.
	if (event.target !== event.currentTarget) return;
	const window = event.currentTarget.ownerGlobal;
	const doc = window.document;
	const tree = window.ZoteroPane?.itemsView;
	const canExpand = hasSelectedContainer(tree, false);
	const canCollapse = hasSelectedContainer(tree, true);
	doc.getElementById(EXPAND_ID).hidden = !canExpand;
	doc.getElementById(COLLAPSE_ID).hidden = !canCollapse;
	doc.getElementById(SEPARATOR_ID).hidden = !(canExpand || canCollapse);
}

function onCommand(event) {
	const tree = event.currentTarget.ownerGlobal.ZoteroPane?.itemsView;
	if (event.currentTarget.id == EXPAND_ID) tree?.expandSelectedRows();
	else tree?.collapseSelectedRows();
}

function menuItem(doc, id, iconClass) {
	const item = doc.createXULElement("menuitem");
	item.id = id;
	item.classList.add("menuitem-iconic", iconClass);
	item.setAttribute("data-l10n-id", id);
	item.addEventListener("command", onCommand);
	return item;
}

function addMenuItems(window) {
	const doc = window.document;
	const popup = doc.getElementById(POPUP_ID);
	if (!popup || doc.getElementById(EXPAND_ID)) return;
	const separator = doc.createXULElement("menuseparator");
	separator.id = SEPARATOR_ID;
	popup.append(separator, menuItem(doc, EXPAND_ID, "zotero-menuitem-expand-all"), menuItem(doc, COLLAPSE_ID, "zotero-menuitem-collapse-others"));
	popup.addEventListener("popupshowing", onPopupShowing);
}

function removeMenuItems(window) {
	const doc = window.document;
	doc.getElementById(POPUP_ID)?.removeEventListener("popupshowing", onPopupShowing);
	for (const id of [SEPARATOR_ID, EXPAND_ID, COLLAPSE_ID]) {
		doc.getElementById(id)?.remove();
	}
}

function onMainWindowLoad({ window }) {
	window.MozXULElement.insertFTLIfNeeded(FTL);
	addMenuItems(window);
}

function onMainWindowUnload({ window }) {
	removeMenuItems(window);
	window.document.querySelector(`link[href="${FTL}"]`)?.remove();
}

function startup() {
	// Windows that were open before the plugin started get no onMainWindowLoad call.
	for (const window of Zotero.getMainWindows()) {
		onMainWindowLoad({ window });
	}
}

function shutdown(data, reason) {
	if (reason == APP_SHUTDOWN) return;
	for (const window of Zotero.getMainWindows()) {
		onMainWindowUnload({ window });
	}
}

function install() {}
function uninstall() {}
