import { Gtk } from "ags/gtk4";
import { useBrightnessState } from "../../hooks/useBrightnessState";
import { formatBrightnessPercentage } from "../../utils/formatters";
import { PageProps } from "../../types";
import { ICONS, UI_CONFIG } from "../../config/constants";

export function BrightnessPage({ onBack }: PageProps) {
    const state = useBrightnessState();

    return (
        <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.SECTION_SPACING}>
            {/* Header with back button */}
            <centerbox
                startWidget={
                    <button onClicked={onBack}>
                        <box orientation={Gtk.Orientation.HORIZONTAL} spacing={UI_CONFIG.COMPONENT_SPACING}>
                            <image iconName={ICONS.BACK} />
                            <label label="Brightness" css="font-weight: bold; font-size: 16px;" />
                        </box>
                    </button> as Gtk.Widget
                }
            />

            {/* Screen Brightness Control */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.ITEM_SPACING}>
                <box orientation={Gtk.Orientation.HORIZONTAL} spacing={UI_CONFIG.COMPONENT_SPACING}>
                    <image iconName={ICONS.MONITOR} />
                    <label label={state.screenName} halign={Gtk.Align.START} hexpand />
                    <label
                        label={state.screen(s => formatBrightnessPercentage(s))}
                        halign={Gtk.Align.END}
                    />
                </box>
                <slider
                    hexpand
                    draw_value={false}
                    value={state.screen}
                    onValueChanged={(self) => {
                        state.setScreen(self.value);
                    }}
                    min={0}
                    max={100}
                    round_digits={0}
                />
            </box>

            {/* Keyboard Backlight Control */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.ITEM_SPACING}>
                <box orientation={Gtk.Orientation.HORIZONTAL} spacing={UI_CONFIG.COMPONENT_SPACING}>
                    <image iconName={ICONS.KEYBOARD} />
                    <label label="Keyboard Backlight" hexpand />
                    <label label={state.kbdLabel} halign={Gtk.Align.END} />
                </box>
                <slider
                    hexpand
                    draw_value={false}
                    value={state.kbd}
                    onValueChanged={(self) => {
                        state.setKbd(self.value);
                    }}
                    min={0}
                    max={state.kbdMax}
                    step={1}
                    round_digits={0}
                />
            </box>
        </box>
    );
}