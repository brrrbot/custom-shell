import Gtk from "gi://Gtk?version=4.0";
import Adw from "gi://Adw?version=1";
import { NotificationCardProps } from "../../types";
import { CSS_CLASSES, UI_CONFIG } from "../../config/constants";
import { getUrgencyLevel } from "../../utils/validation";
import { NotificationHeader } from "./NotificationHeader";
import { NotificationContent } from "./NotificationContent";
import { NotificationActions } from "./NotificationActions";

export function NotificationCard({
    n,
    showActions = true,
    onClose,
    ...props
}: NotificationCardProps) {
    const hasActions = showActions && n.actions.filter(a => a.id !== "default").length > 0;

    return (
        <Adw.Clamp maximumSize={UI_CONFIG.maxWidth} {...props}>
            <box
                cssClasses={[CSS_CLASSES.card, getUrgencyLevel(n)]}
                orientation={Gtk.Orientation.VERTICAL}
                widthRequest={UI_CONFIG.widthRequest}
                spacing={UI_CONFIG.spacing}
            >
                <NotificationHeader n={n} onClose={onClose} />
                <NotificationContent n={n} />
                <NotificationActions n={n} onClose={onClose} visible={hasActions} />
            </box>
        </Adw.Clamp>
    );
}