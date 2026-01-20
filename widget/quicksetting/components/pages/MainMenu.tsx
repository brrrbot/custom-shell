/**
 * Main Menu Page Component
 * Primary quick settings interface with tiles and controls
 */

import { Gtk } from "ags/gtk4";
import { exec } from "ags/process";
import { QSTile } from "../QSTile";
import SystemButton from "../SystemButton";
import { VolumeSlider } from "../VolumeSlider";
import { useBluetoothState } from "../../hooks/useBluetoothState";
import { useNetworkState } from "../../hooks/useNetworkState";
import { ICONS, UI_CONFIG, CSS_CLASSES } from "../../config/constants";
import { PageName } from "../../types";
import { createBinding } from "gnim";
import { powerProfiles } from "../../utils/instances";

interface MainMenuProps {
    navigateTo: (page: PageName) => void;
}

export function MainMenu({ navigateTo }: MainMenuProps) {
    const bluetoothState = useBluetoothState();
    const networkState = useNetworkState();

    return (
        <box name="main" orientation={Gtk.Orientation.VERTICAL} spacing={10}>
            {/* Header with username and system buttons */}
            <centerbox
                valign={Gtk.Align.CENTER}
                startWidget={
                    <label class={CSS_CLASSES.HEADER} label={exec(`bash -c "whoami"`)} /> as Gtk.Widget
                }
                end_widget={<SystemButton /> as Gtk.Widget}
            />

            {/* Quick setting tiles in 2x2 grid */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.ITEM_SPACING}>
                {/* First row: WiFi and Bluetooth */}
                <box orientation={Gtk.Orientation.HORIZONTAL} spacing={UI_CONFIG.ITEM_SPACING} homogeneous>
                    <QSTile
                        icon={ICONS.WIFI}
                        label="Internet"
                        subLabel={networkState.subLabel}
                        active={networkState.isEnabled}
                        onClick={() => navigateTo("wifi")}
                    />
                    <QSTile
                        icon={ICONS.BLUETOOTH_ON}
                        label="Bluetooth"
                        subLabel={bluetoothState.subLabel}
                        active={bluetoothState.isPowered}
                        onClick={() => navigateTo("bluetooth")}
                    />
                </box>

                {/* Second row: Power and Display */}
                <box orientation={Gtk.Orientation.HORIZONTAL} spacing={UI_CONFIG.ITEM_SPACING} homogeneous>
                    <QSTile
                        icon={ICONS.POWER}
                        label="Power"
                        subLabel={createBinding(powerProfiles, "activeProfile")}
                        onClick={() => navigateTo("powerprofile")}
                    />
                    <QSTile
                        icon={ICONS.BRIGHTNESS}
                        label="Display"
                        subLabel="Brightness"
                        onClick={() => navigateTo("brightness")}
                    />
                </box>
            </box>

            {/* Spacer to push sliders to bottom */}
            <box hexpand />

            {/* Volume controls */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.SMALL_SPACING} class={CSS_CLASSES.SLIDERS}>
                <VolumeSlider />
            </box>
        </box>
    );
}