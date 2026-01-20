import Gtk from "gi://Gtk?version=4.0";
import { NotificationActionsProps } from "../../types";
import { CSS_CLASSES, UI_CONFIG } from "../../config/constants";

export function NotificationActions({ n, onClose, visible = true }: NotificationActionsProps) {
    const notificationActions = n.actions.filter((action) => action.id !== "default");

    return (
        <box
            class={CSS_CLASSES.actions}
            spacing={UI_CONFIG.spacing}
            visible={visible && notificationActions.length > 0}
        >
            {notificationActions.map(({ label, id }) => (
                <button
                    class={`${CSS_CLASSES.button} ${CSS_CLASSES.actionButton}`}
                    hexpand
                    onClicked={() => {
                        n.invoke(id);
                        onClose();
                    }}
                >
                    <label
                        label={label}
                        halign={Gtk.Align.CENTER}
                        hexpand
                    />
                </button>
            ))}
        </box>
    );
}