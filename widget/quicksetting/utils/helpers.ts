import { NETWORK_CONFIG, WINDOW_CONFIG } from "../config/constants";
import AstalNetwork from "gi://AstalNetwork?version=0.1";
import AstalBluetooth from "gi://AstalBluetooth?version=0.1";
import { Gdk } from "ags/gtk4";
import { execAsync } from "ags/process";

export function getAccessPointIcon(strength: number): string {
    const { SIGNAL_STRENGTH, ICONS } = NETWORK_CONFIG;

    if (strength >= SIGNAL_STRENGTH.HIGH) return ICONS.HIGH;
    if (strength >= SIGNAL_STRENGTH.MEDIUM) return ICONS.MEDIUM;
    if (strength >= SIGNAL_STRENGTH.LOW) return ICONS.LOW;
    if (strength >= SIGNAL_STRENGTH.WEAK) return ICONS.ZERO;

    return ICONS.ZERO;
}

export function sortBluetoothDevices(devices: AstalBluetooth.Device[]): AstalBluetooth.Device[] {
    return devices
        .filter(device => device.name !== null)
        .sort((a, b) => Number(b.connected) - Number(a.connected));
}

export function sortAccessPoints(
    accessPoints: AstalNetwork.AccessPoint[],
    currentSsid: string | null
): AstalNetwork.AccessPoint[] {
    const uniqueAPs = new Map<string, AstalNetwork.AccessPoint>();

    accessPoints
        .filter(ap => ap.ssid && ap.ssid !== null)
        .forEach(ap => {
            const existing = uniqueAPs.get(ap.ssid);
            if (!existing || ap.strength > existing.strength) {
                uniqueAPs.set(ap.ssid, ap);
            }
        });

    return Array.from(uniqueAPs.values())
        .sort((a, b) => b.strength - a.strength)
        .sort((a, b) => Number(currentSsid === b.ssid) - Number(currentSsid === a.ssid));
}

export async function connectToWifiNetwork(accessPoint: AstalNetwork.AccessPoint): Promise<void> {
    try {
        await execAsync(`nmcli device wifi connect ${accessPoint.bssid}`);
        console.log(`Connected to ${accessPoint.ssid}`);
    } catch (error) {
        console.error(`Failed to connect to ${accessPoint.ssid}:`, error);
        throw error;
    }
}

export function getWindowNameForMonitor(monitor: Gdk.Monitor): string {
    const monitorName = monitor.get_connector() || monitor.get_model() || "0";
    return `${WINDOW_CONFIG.NAME_PREFIX}-${monitorName}`;
}

export function getMonitorIdentifier(monitor: Gdk.Monitor): string {
    return monitor.get_connector() || monitor.get_model() || "0";
}

export function getScanningClass(isScanning: boolean): string {
    return isScanning ? "scanning active" : "scanning";
}