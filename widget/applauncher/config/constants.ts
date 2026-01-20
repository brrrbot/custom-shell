export const MAX_SEARCH_RESULTS = 8;
export const SEARCH_PLACEHOLDER = "Start typing to search";

export const WINDOW_CONFIG = {
    name: "launcher",
    class: "launcher-window",
} as const;

export const CONTENT_CONFIG = {
    name: "launcher-content",
    class: "launcher-content",
} as const;

export const SEARCH_ENTRY_CONFIG = {
    class: "launcher-entry",
} as const;

export const APP_ITEM_CONFIG = {
    class: "app-item",
    maxLabelChars: 40,
    spacing: 12,
} as const;

export const SHORTCUT_KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;