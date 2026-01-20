import { BRIGHTNESS_CONFIG } from "../config/constants";

export function formatVolumePercentage(volume: number): string {
    return `${Math.round(volume * 100)}%`;
}

export function formatBatteryPercentage(percentage: number): string {
    return `${Math.round(percentage * 100)}%`;
}

export function formatBrightnessPercentage(brightness: number): string {
    return `${Math.round(brightness)}%`;
}

export function formatSignalStrength(strength: number): string {
    return `${Math.round(strength)}%`;
}

export function getKeyboardBrightnessLabel(kbd: number, kbdMax: number): string {
    const { KEYBOARD_LEVELS, LABELS } = BRIGHTNESS_CONFIG;

    if (kbd === 0) return LABELS.OFF;

    const percent = kbd / kbdMax;

    if (percent < KEYBOARD_LEVELS.LOW) return LABELS.LOW;
    if (percent < KEYBOARD_LEVELS.MEDIUM) return LABELS.MEDIUM;
    if (kbd === kbdMax) return LABELS.MAX;

    return LABELS.HIGH;
}

export function getBluetoothStatusLabel(powered: boolean, connected: boolean): string {
    if (!powered) return "Off";
    if (connected) return "Connected";
    return "On";
}

export function getWifiStatusLabel(enabled: boolean, ssid: string | null): string {
    if (!enabled) return "Off";
    if (ssid) return ssid;
    return "Not Connected";
}