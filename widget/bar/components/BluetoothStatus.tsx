import { useBluetooth } from "../hooks/useBluetooth";
import { StatusIcon } from "./StatusIcon";

export function BluetoothStatus() {
    const bluetooth = useBluetooth();

    return (
        <StatusIcon
            iconName={bluetooth.icon}
            tooltip={bluetooth.tooltip}
        />
    );
}