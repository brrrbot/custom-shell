import { Gtk } from "ags/gtk4";
import { For } from "ags";
import { BluetoothDeviceItem } from "../items/BluetoothDeviceItem";
import { useBluetoothState } from "../../hooks/useBluetoothState";
import { PageProps } from "../../types";
import { ICONS, UI_CONFIG, CSS_CLASSES } from "../../config/constants";

export function BluetoothPage({ onBack }: PageProps) {
    const state = useBluetoothState();

    return (
        <box
            orientation={Gtk.Orientation.VERTICAL}
            spacing={UI_CONFIG.SECTION_SPACING}
            css={`padding: ${UI_CONFIG.PADDING.STANDARD}px;`}
        >
            {/* Header with back button, scan, and power toggle */}
            <box spacing={UI_CONFIG.COMPONENT_SPACING}>
                {/* Back button */}
                <button onClicked={onBack} focusOnClick={false}>
                    <box spacing={UI_CONFIG.COMPONENT_SPACING}>
                        <image iconName={ICONS.BACK} pixelSize={UI_CONFIG.ICON_SIZE.SMALL} />
                        <label label="Bluetooth" css="font-weight: bold; font-size: 16px;" />
                    </box>
                </button>

                <box hexpand />

                {/* Scan/Refresh button with animation */}
                <button
                    cssClasses={[CSS_CLASSES.SCAN_BUTTON]}
                    onClicked={state.toggleDiscovery}
                    focusOnClick={false}
                    tooltipText={state.isScanning.as(s => s ? "Stop Scanning" : "Start Scanning")}
                >
                    <image
                        iconName={ICONS.REFRESH}
                        pixelSize={UI_CONFIG.ICON_SIZE.SMALL}
                        cssClasses={state.scanningClass.as(c => c.split(" "))}
                    />
                </button>

                {/* Power toggle switch */}
                <switch
                    valign={Gtk.Align.CENTER}
                    active={state.isPowered}
                    onNotifyActive={() => {
                        state.togglePower();
                    }}
                />
            </box>

            {/* Device list in scrollable area */}
            <scrolledwindow vexpand css={`min-height: ${UI_CONFIG.MIN_SCROLL_HEIGHT}px;`}>
                <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.SMALL_SPACING}>
                    <For each={state.sortedDevices}>
                        {(device) => (
                            <BluetoothDeviceItem
                                device={device}
                                isPowered={state.isPowered.get()}
                                togglePower={state.togglePower}
                            />
                        )}
                    </For>
                </box>
            </scrolledwindow>
        </box>
    );
}