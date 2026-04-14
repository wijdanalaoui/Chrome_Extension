const MENU_ID = "translate-to-darija";

// Create context menu when extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: "Translate to Darija",
    contexts: ["selection"]
  });
});

// Open side panel from context menu click and store selected text
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== MENU_ID) return;
  if (!tab?.windowId) return;

  const selectedText = info.selectionText || "";

  await chrome.storage.local.set({
    selectedText,
    lastUpdated: Date.now()
  });

  await chrome.sidePanel.open({ windowId: tab.windowId });
});