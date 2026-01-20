import { createBinding, createComputed } from "ags";
import { wifi } from "../utils/instances";
import { sortAccessPoints, connectToWifiNetwork, getScanningClass } from "../utils/helpers";
import { getWifiStatusLabel } from "../utils/formatters";
import { NetworkState } from "../types";
import AstalNetwork from "gi://AstalNetwork?version=0.1";

export function useNetworkState(): NetworkState {
    const isEnabled = createBinding(wifi, "enabled");
    const activeConnection = createBinding(wifi, "active_connection");
    const ssid = createBinding(wifi, "ssid");
    const accessPoints = createBinding(wifi, "access_points");
    const connectionStrength = createBinding(wifi, "strength");
    const isScanning = createBinding(wifi, "scanning");

    const sortedAccessPoints = createComputed(
        [accessPoints, ssid],
        (aps, currentSsid) => sortAccessPoints(aps, currentSsid)
    );

    const scanningClass = isScanning.as(scanning => getScanningClass(scanning));

    const subLabel = createComputed(
        [isEnabled, ssid],
        (enabled, currentSsid) => getWifiStatusLabel(enabled, currentSsid)
    );

    const setEnabled = (enabled: boolean) => {
        wifi.set_enabled(enabled);
    };

    const scan = () => {
        wifi.scan();
    };

    const connect = async (ap: AstalNetwork.AccessPoint) => {
        await connectToWifiNetwork(ap);
    };

    return {
        isEnabled,
        activeConnection,
        ssid,
        accessPoints,
        connectionStrength,
        isScanning,
        sortedAccessPoints,
        scanningClass,
        subLabel,
        setEnabled,
        scan,
        connect,
    };
}