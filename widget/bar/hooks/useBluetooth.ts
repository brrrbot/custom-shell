import AstalBluetooth from "gi://AstalBluetooth?version=0.1";
import { MaybeAccessor } from "../types";
import { createBinding, createComputed } from "gnim";
import { getBluetoothIcon } from "../icons/bluetooth";

export interface BluetoothState {
    icon: MaybeAccessor<string>;
    tooltip: MaybeAccessor<string>;
}

export function useBluetooth(): BluetoothState {
    const bluetooth = AstalBluetooth.get_default();

    const BluetoothState = createComputed([
        createBinding(bluetooth, "is_powered"),
        createBinding(bluetooth, "is_connected"),
    ]);

    return {
        icon: BluetoothState(([isPowered, isConnected]) =>
            getBluetoothIcon(isPowered, isConnected)
        ),
        tooltip: BluetoothState(([isPowered, isConnected]) => {
            if (!isPowered) return "Bluetooth Off";
            if (isConnected) return "Bluetooth Connected";
            return "Bluetooth On";
        }),
    };
}