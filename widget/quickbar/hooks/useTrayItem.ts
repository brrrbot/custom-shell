import { createBinding } from "ags";
import { trayInstance } from "../utils/instances";
import type { AstalTray } from "../types";
import Gtk from "gi://Gtk?version=4.0";

export function useTrayItems() {
    return createBinding(trayInstance, "items");
}

export function initializeTrayButton(
    btn: Gtk.MenuButton,
    item: AstalTray.TrayItem
): void {
    btn.menuModel = item.menuModel;
    btn.insert_action_group("dbusmenu", item.actionGroup);

    item.connect("notify::action-group", () => {
        btn.insert_action_group("dbusmenu", item.actionGroup);
    });

    btn.set_direction(Gtk.ArrowType.UP);
}
export function useTrayIcon(item: AstalTray.TrayItem) {
    return createBinding(item, "gicon");
}
