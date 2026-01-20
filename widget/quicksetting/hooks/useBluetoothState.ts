import { createBinding, createComputed } from "ags";
import { bluetooth } from "../utils/instances";
import { sortBluetoothDevices, getScanningClass } from "../utils/helpers";
import { getBluetoothStatusLabel } from "../utils/formatters";
import { BluetoothState } from "../types";

export function useBluetoothState(): BluetoothState {
    const isPowered = createBinding(bluetooth, "isPowered");
    const isConnected = createBinding(bluetooth, "isConnected");
    const devices = createBinding(bluetooth, "devices");
    const isScanning = createBinding(bluetooth.adapter, "discovering");

    const sortedDevices = devices.as(devs => sortBluetoothDevices(devs));

    const scanningClass = isScanning.as(scanning => getScanningClass(scanning));

    const subLabel = createComputed(
        [isPowered, isConnected],
        (powered, connected) => getBluetoothStatusLabel(powered, connected)
    );

    const togglePower = () => {
        bluetooth.toggle();
    };

    const toggleDiscovery = () => {
        if (bluetooth.adapter.discovering) {
            bluetooth.adapter.stop_discovery();
        } else {
            bluetooth.adapter.start_discovery();
        }
    };

    return {
        isPowered,
        isConnected,
        devices,
        isScanning,
        sortedDevices,
        scanningClass,
        subLabel,
        togglePower,
        toggleDiscovery,
    };
}