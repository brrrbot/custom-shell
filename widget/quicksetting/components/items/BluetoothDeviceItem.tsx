import { Gtk } from "ags/gtk4";
import { createBinding, createComputed } from "ags";
import { timeout } from "ags/time";
import { BluetoothDeviceItemProps } from "../../types";
import { CSS_CLASSES, ICONS, UI_CONFIG, ANIMATION_CONFIG } from "../../config/constants";
import { formatBatteryPercentage } from "../../utils/formatters";

export function BluetoothDeviceItem({
    device,
    isPowered,
    togglePower
}: BluetoothDeviceItemProps) {
    const connected = createBinding(device, "connected");
    const percentage = createBinding(device, "batteryPercentage");

    const showBattery = createComputed(
        [connected, percentage],
        (isConnected, batteryPercent) => isConnected && batteryPercent > 0
    );

    const handleClick = () => {
        if (!isPowered) {
            togglePower();
        }

        timeout(ANIMATION_CONFIG.BLUETOOTH_CONNECT_DELAY, () => {
            device.connect_device(() => {
            });
        });
    };

    const iconName = device.icon === null
        ? ICONS.BLUETOOTH_CONNECTED
        : device.icon + "-symbolic";

    return (
        <button
            cssClasses={[CSS_CLASSES.BLUETOOTH_DEVICE]}
            onClicked={handleClick}
            focusOnClick={false}
        >
            <box spacing={UI_CONFIG.COMPONENT_SPACING} css={`padding: ${UI_CONFIG.PADDING.ITEM}px;`}>
                <image iconName={iconName} pixelSize={UI_CONFIG.ICON_SIZE.MEDIUM} />

                <label label={device.name} halign={Gtk.Align.START} />

                <label
                    label={percentage.as(p => formatBatteryPercentage(p))}
                    visible={showBattery}
                    css="opacity: 0.7;"
                />

                <box hexpand />
            </box>
        </button>
    );
}