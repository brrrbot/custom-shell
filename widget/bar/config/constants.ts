export const BAR_HEIGHT = 50;
export const BAR_WIDTH_PERCENTAGE = 0.2;
export const STATUS_ITEM_SPACING = 12;
export const ICON_LABEL_SPACING = 6;
export const BAR_MARGIN_TOP = 5;
export const BAR_MARGIN_RIGHT = 10;

export const BATTERY_THRESHOLDS = {
    FULL: 80,
    MEDIUM: 60,
    LOW: 40,
    EMPTY:20,
    CRITICAL: 10,
} as const;

export const BRIGHTNESS_THRESHOLDS = {
    LOW: 0.33,
    MEDIUM: 0.66,
} as const;

export const WIFI_STRENGTH_THRESHOLDS = {
    HIGH: 80,
    MEDIUM: 60,
    LOW: 40,
    ZERO: 20,
} as const;

export const VOLUME_THRESHOLDS = {
    LOW: 30,
    MEDIUM: 70,
} as const;