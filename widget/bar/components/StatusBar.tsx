import { Gtk } from "ags/gtk4";
import { QuickSetting } from "../../quicksetting/index";
import { BatteryStatus } from "./BatteryStatus";
import { BluetoothStatus } from "./BluetoothStatus";
import { BrightnessStatus } from "./BrightnessStatus";
import { NetworkStatus } from "./NetworkStatus";
import { VolumeStatus } from "./VolumeStatus";
import { StatusDivider } from "./StatusDivider";
import { StatusBarProps } from "../types";
import { STATUS_ITEM_SPACING } from "../config/constants";

export function StatusBar({ quickSettingWindowName }: StatusBarProps) {
    return (
        <box
            $type="end"
            hexpand
            halign={Gtk.Align.CENTER}
            spacing={STATUS_ITEM_SPACING}
        >
            <BluetoothStatus />
            <BrightnessStatus />
            <VolumeStatus />

            <StatusDivider />

            <NetworkStatus />

            <StatusDivider />

            <BatteryStatus />
            <QuickSetting windowName={quickSettingWindowName} />
        </box>
    );
}
