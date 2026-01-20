import { Gtk } from "ags/gtk4";
import { For, With } from "ags";
import { NetworkAccessPointItem } from "../items/NetworkAccessPointItem";
import { useNetworkState } from "../../hooks/useNetworkState";
import { getAccessPointIcon } from "../../utils/helpers";
import { PageProps } from "../../types";
import { ICONS, UI_CONFIG, CSS_CLASSES } from "../../config/constants";

export function NetworkPage({ onBack }: PageProps) {
    const state = useNetworkState();

    return (
        <box
            orientation={Gtk.Orientation.VERTICAL}
            spacing={UI_CONFIG.SECTION_SPACING}
            css={`padding: ${UI_CONFIG.PADDING.STANDARD}px;`}
        >
            {/* Header with back button, scan, and WiFi toggle */}
            <box spacing={UI_CONFIG.COMPONENT_SPACING}>
                {/* Back button */}
                <button onClicked={onBack} focusOnClick={false}>
                    <box spacing={UI_CONFIG.COMPONENT_SPACING}>
                        <image iconName={ICONS.BACK} pixelSize={UI_CONFIG.ICON_SIZE.SMALL} />
                        <label label="Wi-Fi" css="font-weight: bold; font-size: 16px;" />
                    </box>
                </button>

                <box hexpand />

                {/* Scan/Refresh button with animation */}
                <button
                    cssClasses={[CSS_CLASSES.SCAN_BUTTON]}
                    onClicked={state.scan}
                    focusOnClick={false}
                    tooltipText={state.isScanning.as(s => s ? "Scanning..." : "Scan Networks")}
                >
                    <image
                        iconName={ICONS.REFRESH}
                        pixelSize={UI_CONFIG.ICON_SIZE.SMALL}
                        cssClasses={state.scanningClass.as(c => c.split(" "))}
                    />
                </button>

                {/* WiFi enable/disable toggle */}
                <switch
                    valign={Gtk.Align.CENTER}
                    active={state.isEnabled}
                    onNotifyActive={({ state: switchState }) => {
                        state.setEnabled(switchState);
                    }}
                />
            </box>

            {/* Connected Network Section */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.COMPONENT_SPACING}>
                <label
                    label="Connected Network"
                    halign={Gtk.Align.START}
                    css="font-weight: bold; opacity: 0.7;"
                />
                <With value={state.activeConnection}>
                    {(conn) => conn ? (
                        <box
                            cssClasses={[CSS_CLASSES.CONNECTED_NETWORK]}
                            spacing={UI_CONFIG.COMPONENT_SPACING}
                            css={`padding: ${UI_CONFIG.PADDING.COMPACT}px; background: rgba(255, 255, 255, 0.1); border-radius: 8px;`}
                        >
                            <image
                                iconName={state.connectionStrength.as(strength => getAccessPointIcon(strength))}
                                pixelSize={UI_CONFIG.ICON_SIZE.MEDIUM}
                            />
                            <label
                                label={state.ssid.as(s => s || "Unknown Network")}
                                halign={Gtk.Align.START}
                                hexpand
                            />
                        </box>
                    ) : (
                        <label
                            label="No Active Connection"
                            halign={Gtk.Align.START}
                            css={`opacity: 0.5; padding: ${UI_CONFIG.PADDING.COMPACT}px;`}
                        />
                    )}
                </With>
            </box>

            {/* Available Networks List */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.COMPONENT_SPACING}>
                <label
                    label="Available Networks"
                    halign={Gtk.Align.START}
                    css="font-weight: bold; opacity: 0.7;"
                />
                <scrolledwindow vexpand css={`min-height: ${UI_CONFIG.MIN_SCROLL_HEIGHT}px;`}>
                    <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.SMALL_SPACING}>
                        <For each={state.sortedAccessPoints}>
                            {(ap) => (
                                <NetworkAccessPointItem
                                    accessPoint={ap}
                                    onConnect={state.connect}
                                />
                            )}
                        </For>
                    </box>
                </scrolledwindow>
            </box>
        </box>
    );
}