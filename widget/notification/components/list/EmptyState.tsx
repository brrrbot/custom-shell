import Gtk from "gi://Gtk?version=4.0";
import { CSS_CLASSES, ICONS, UI_CONFIG, TEXT } from "../../config/constants";
import { useNotifications } from "../../hooks/useNotificationState";

export function EmptyState() {
    const notifications = useNotifications();

    return (
        <box
            class={CSS_CLASSES.empty}
            halign={Gtk.Align.CENTER}
            valign={Gtk.Align.CENTER}
            vexpand
            visible={notifications((n) => n.length === 0)}
            orientation={Gtk.Orientation.VERTICAL}
            spacing={12}
        >
            <image
                iconName={ICONS.notification}
                pixelSize={UI_CONFIG.emptyStateIconSize}
                cssClasses={[CSS_CLASSES.icon]}
            />
            <label
                label={TEXT.emptyStateTitle}
                cssClasses={[CSS_CLASSES.emptyLabel]}
            />
        </box>
    );
}