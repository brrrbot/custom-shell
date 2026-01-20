import { Gtk } from "ags/gtk4";
import { QSTileProps } from "../types";
import { CSS_CLASSES, ICONS } from "../config/constants";

export function QSTile({ icon, label, subLabel = "", active, onClick }: QSTileProps) {
    const className = active
        ? active(a => `${CSS_CLASSES.TILE} ${a ? CSS_CLASSES.TILE_ACTIVE : ""}`)
        : CSS_CLASSES.TILE;

    return (
        <button
            class={className}
            onClicked={onClick}
            hexpand
        >
            <centerbox
                startWidget={
                    <box spacing={10} valign={Gtk.Align.CENTER}>
                        <image iconName={icon} />
                        <box orientation={Gtk.Orientation.VERTICAL} valign={Gtk.Align.CENTER}>
                            <label class={CSS_CLASSES.TILE_TITLE} label={label} xalign={0} />
                            {subLabel && (
                                <label class={CSS_CLASSES.TILE_SUBTITLE} label={subLabel} xalign={0} />
                            )}
                        </box>
                    </box> as Gtk.Widget
                }
                endWidget={
                    <image iconName={ICONS.NEXT} class={CSS_CLASSES.ARROW} /> as Gtk.Widget
                }
            />
        </button>
    );
}