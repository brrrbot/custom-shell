import Gtk from "gi://Gtk?version=4.0";
import Pango from "gi://Pango?version=1.0";
import { NotificationHeaderProps } from "../../types";
import { CSS_CLASSES, ICONS, UI_CONFIG, TEXT } from "../../config/constants";
import { isIcon } from "../../utils/validation";

export function NotificationHeader({ n, onClose }: NotificationHeaderProps) {
    const hasIcon = n.appIcon || isIcon(n.desktopEntry);

    return (
        <box class={CSS_CLASSES.header} spacing={UI_CONFIG.spacing}>
            {hasIcon && (
                <image
                    class={CSS_CLASSES.icon}
                    iconName={n.appIcon || n.desktopEntry}
                    pixelSize={UI_CONFIG.iconSize}
                />
            )}
            <label
                class={CSS_CLASSES.title}
                halign={Gtk.Align.START}
                ellipsize={Pango.EllipsizeMode.END}
                label={n.appName || TEXT.unknownApp}
            />
            <button
                class={`${CSS_CLASSES.button} ${CSS_CLASSES.closeButton}`}
                onClicked={() => onClose()}
                focusOnClick={false}
            >
                <image
                    iconName={ICONS.close}
                    pixelSize={UI_CONFIG.closeIconSize}
                />
            </button>
        </box>
    );
}