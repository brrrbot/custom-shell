import { Astal, Gtk } from "ags/gtk4";
import AstalNotifd from "gi://AstalNotifd?version=0.1";
import { createState, For } from "ags";
import { PopupWindowConfig } from "../../types";
import { POPUP_CONFIG, CSS_CLASSES } from "../../config/constants";
import { notifd } from "../../utils/instances";
import { PopupNotification } from "./PopupNotification";

export function PopupWindow({
    position = POPUP_CONFIG.position,
    margin = POPUP_CONFIG.margin,
    maxNotifications = POPUP_CONFIG.maxNotifications,
    timeout = POPUP_CONFIG.timeout,
}: PopupWindowConfig = {}) {
    const [popups, setPopups] = createState<AstalNotifd.Notification[]>([]);

    const isTop = position.includes("top");
    const anchor = (() => {
        const anchors = [];
        if (isTop) anchors.push(Astal.WindowAnchor.TOP);
        else anchors.push(Astal.WindowAnchor.BOTTOM);

        if (position.includes("left")) anchors.push(Astal.WindowAnchor.LEFT);
        else if (position.includes("right")) anchors.push(Astal.WindowAnchor.RIGHT);

        return anchors.reduce((a, b) => a | b);
    })();

    const addNotification = (notif: AstalNotifd.Notification) => {
        if (notifd.dontDisturb) return;

        setPopups((current) => {
            if (current.find(n => n.id === notif.id)) {
                return current;
            }

            const updated = [notif, ...current].slice(0, maxNotifications);
            return updated;
        });
    };

    const removeNotification = (notif: AstalNotifd.Notification) => {
        setPopups((current) => current.filter(n => n.id !== notif.id));
    };

    notifd.connect("notified", (_, notifId: number) => {
        const notif = notifd.get_notification(notifId);
        if (notif) {
            addNotification(notif);
        }
    });

    notifd.connect("resolved", (_, notifId: number) => {
        setPopups((current) => current.filter(n => n.id !== notifId));
    });

    return (
        <window
            name="notifications-popup"
            namespace="notifications-popup"
            layer={Astal.Layer.OVERLAY}
            anchor={anchor}
            exclusivity={Astal.Exclusivity.NORMAL}
            keymode={Astal.Keymode.NONE}
            visible={true}
            cssClasses={[CSS_CLASSES.popupWindow]}
        >
            <box
                orientation={Gtk.Orientation.VERTICAL}
                spacing={8}
                css={`margin: ${margin}px;`}
                valign={isTop ? Gtk.Align.START : Gtk.Align.END}
            >
                <For each={popups}>
                    {(notif) => (
                        <PopupNotification
                            n={notif}
                            showActions={true}
                            timeout={timeout}
                            position={isTop ? "top" : "bottom"}
                            onHide={removeNotification}
                        />
                    )}
                </For>
            </box>
        </window>
    );
}