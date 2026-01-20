
import { Gtk } from "ags/gtk4";
import { StatusIcon } from "./StatusIcon";
import { StatusItemProps } from "../types";
import { ICON_LABEL_SPACING } from "../config/constants";

export function StatusItem({
    icon,
    label,
    spacing = ICON_LABEL_SPACING,
    tooltip
}: StatusItemProps) {
    return (
        <box orientation={Gtk.Orientation.HORIZONTAL} spacing={spacing}>
            <StatusIcon iconName={icon} tooltip={tooltip} />
            {label !== undefined && <label label={label} />}
        </box>
    );
}