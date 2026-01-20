import { timeout } from "ags/time";

export const UI_CONFIG = {
    maxWidth: 400,
    widthRequest: 400,
    iconSize: 20,
    closeIconSize: 16,
    largeIconSize: 80,
    imageSize: 80,
    maxBodyChars: 40,
    spacing: 8,
    emptyStateIconSize: 48,
} as const;

export const TIMING = {
    popupTimeout: 5000,
    revealDuration: 300,
    dismissDelay: 500,
    timerInterval: 100,
} as const;

export const POPUP_CONFIG = {
    position: "bottom-right" as const,
    margin: 16,
    maxNotifications: 5,
    timeout: TIMING.popupTimeout,
} as const;

export const CSS_CLASSES = {
    card: "notif-card",
    header: "notif-header",
    icon: "notif-icon",
    title: "notif-title",
    button: "notif-btm",
    closeButton: "close",
    iconButton: "icon",
    content: "notif-content",
    imageBox: "notif-image-box",
    summary: "notif-summary",
    body: "notif-body",
    actions: "notif-actions",
    actionButton: "action",
    list: "notif-list",
    module: "notif-module",
    empty: "notif-empty",
    emptyLabel: "notif-label",
    count: "notif-count",
    popupWindow: "notif-popup-window",
} as const;

export const ICONS = {
    close: "window-close-symbolic",
    back: "go-previous-symbolic",
    notification: "notification-symbolic",
    notificationDisabled: "notification-disabled-symbolic",
    trash: "user-trash-symbolic",
} as const;

export const URGENCY_CLASSES = {
    low: "low",
    normal: "normal",
    critical: "critical",
} as const;

export const TEXT = {
    emptyStateTitle: "Your inbox is empty",
    listTitle: "Notifications",
    dndTooltipEnabled: "Enable notifications",
    dndTooltipDisabled: "Do not disturb",
    clearAllTooltip: "Clear all notifications",
    unknownApp: "UNKNOWN",
} as const;

export const DATE_FORMATS = {
    default: "%H:%M",
    fullDate: "%b %d",
} as const;