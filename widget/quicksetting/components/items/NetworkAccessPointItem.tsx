import { Gtk } from "ags/gtk4";
import { NetworkAccessPointItemProps } from "../../types";
import { CSS_CLASSES, UI_CONFIG } from "../../config/constants";
import { getAccessPointIcon } from "../../utils/helpers";
import { formatSignalStrength } from "../../utils/formatters";

export function NetworkAccessPointItem({
    accessPoint,
    onConnect
}: NetworkAccessPointItemProps) {
    const handleClick = () => {
        onConnect(accessPoint);
    };

    const icon = getAccessPointIcon(accessPoint.strength);
    const strengthLabel = formatSignalStrength(accessPoint.strength);
    const tooltipText = `Signal: ${strengthLabel}`;

    return (
        <button
            cssClasses={[CSS_CLASSES.ACCESS_POINT]}
            onClicked={handleClick}
            focusOnClick={false}
            tooltipText={tooltipText}
        >
            <box spacing={UI_CONFIG.COMPONENT_SPACING} css={`padding: ${UI_CONFIG.PADDING.ITEM}px;`}>
                <image iconName={icon} pixelSize={UI_CONFIG.ICON_SIZE.MEDIUM} />

                <label
                    label={accessPoint.ssid || "Unknown"}
                    halign={Gtk.Align.START}
                    hexpand
                />

                <label
                    label={strengthLabel}
                    css="opacity: 0.7; font-size: 0.9em;"
                />
            </box>
        </button>
    );
}