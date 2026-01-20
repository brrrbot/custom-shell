export const UI_CONFIG = {
    BAR_HEIGHT_OFFSET: 60,
    PANEL_WIDTH: 300,
    MIN_SCROLL_HEIGHT: 300,
    SECTION_SPACING: 12,
    ITEM_SPACING: 6,
    COMPONENT_SPACING: 8,
    SMALL_SPACING: 4,

    ICON_SIZE: {
        SMALL: 20,
        MEDIUM: 24,
    },

    PADDING: {
        STANDARD: 16,
        ITEM: 8,
        COMPACT: 12,
    },
} as const;

export const ANIMATION_CONFIG = {
    PAGE_TRANSITION_DURATION: 20,
    SLIDER_DEBOUNCE_MS: 50,
    BLUETOOTH_CONNECT_DELAY: 100,
} as const;

export const POWER_PROFILE_CONFIG = {
    PROFILES: ["power-saver", "balanced", "performance"] as const,

    PROFILE_MAP: {
        "power-saver": { value: 0, label: "Power Saver", icon: "power-saver-symbolic" },
        "balanced": { value: 1, label: "Balanced", icon: "balanced-symbolic" },
        "performance": { value: 2, label: "Performance", icon: "performance-symbolic" },
    },
} as const;

export const NETWORK_CONFIG = {
    SIGNAL_STRENGTH: {
        HIGH: 80,
        MEDIUM: 60,
        LOW: 40,
        WEAK: 20,
    },

    ICONS: {
        HIGH: "custom-wifi-high-symbolic",
        MEDIUM: "custom-wifi-medium-symbolic",
        LOW: "custom-wifi-low-symbolic",
        ZERO: "custom-wifi-zero-symbolic",
    },
} as const;

export const BRIGHTNESS_CONFIG = {
    KEYBOARD_LEVELS: {
        LOW: 0.33,
        MEDIUM: 0.66,
    },

    LABELS: {
        OFF: "off",
        LOW: "low",
        MEDIUM: "medium",
        HIGH: "high",
        MAX: "max",
    },
} as const;

export const ICONS = {
    // Navigation
    BACK: "go-previous-symbolic",
    NEXT: "go-next-symbolic",
    REFRESH: "view-refresh-symbolic",
    MENU: "open-menu-symbolic",

    // Connectivity
    BLUETOOTH_ON: "custom-bluetooth-on-symbolic",
    BLUETOOTH_CONNECTED: "custom-bluetooth-connected-symbolic",
    WIFI: "custom-wifi-high-symbolic",

    // System
    POWER: "power-plug-symbolic",
    BRIGHTNESS: "custom-brightness-high-symbolic",
    MONITOR: "custom-monitor-symbolic",
    KEYBOARD: "custom-keyboard-symbolic",

    // Audio
    SPEAKER: "audio-speakers-symbolic",
    MICROPHONE: "audio-input-microphone-symbolic",
    VOLUME_HIGH: "volume-high-symbolic",
    VOLUME_MUTE: "volume-mute-symbolic",

    // Power Actions
    SLEEP: "custom-system-sleep-symbolic",
    LOCK: "custom-system-lock-symbolic",
    REBOOT: "custom-system-reboot-symbolic",
    SHUTDOWN: "custom-system-shutdown-symbolic",
} as const;

export const CSS_CLASSES = {
    PANEL: "quick-setting-panel",
    WINDOW: "quick-setting-window",
    TILE: "qs-tile",
    TILE_ACTIVE: "active",
    TILE_TITLE: "tile-title",
    TILE_SUBTITLE: "tile-subtitle",
    HEADER: "header-label",
    SLIDERS: "qs-sliders",
    ARROW: "arrow-icon",
    SCAN_BUTTON: "scan-button",
    SCANNING: "scanning",
    SCANNING_ACTIVE: "active",
    BLUETOOTH_DEVICE: "bluetooth-device-item",
    ACCESS_POINT: "access-point-item",
    CONNECTED_NETWORK: "connected-network",
} as const;

export const WINDOW_CONFIG = {
    NAME_PREFIX: "quick-setting-window",
} as const;