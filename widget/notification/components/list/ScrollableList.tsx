import Gtk from "gi://Gtk?version=4.0";
import { For } from "ags";
import { CSS_CLASSES, UI_CONFIG } from "../../config/constants";
import { useSortedNotifications } from "../../hooks/useNotificationState";
import { NotificationCard } from "../core/NotificationCard";

export function ScrollableList() {
  const list = useSortedNotifications();

  return (
    <scrolledwindow
      hscrollbarPolicy={Gtk.PolicyType.NEVER}
      vscrollbarPolicy={Gtk.PolicyType.AUTOMATIC}
    >
      <box
        class={CSS_CLASSES.list}
        orientation={Gtk.Orientation.VERTICAL}
        spacing={UI_CONFIG.spacing}
        vexpand
      >
        <For each={list}>
          {(notif) => (
            <NotificationCard 
              n={notif} 
              onClose={() => notif.dismiss()}
              showActions={true}
            />
          )}
        </For>
      </box>
    </scrolledwindow>
  );
}