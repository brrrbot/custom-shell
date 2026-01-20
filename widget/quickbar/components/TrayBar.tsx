import { For } from "ags";
import { useTrayItems } from "../hooks/useTrayItem";
import { TRAY_CONFIG } from "../config/constants";
import TrayButton from "./TrayButton";
import { Gtk } from "ags/gtk4";

export default function TrayBar() {
    const items = useTrayItems();

    return (
        <box 
            spacing={TRAY_CONFIG.itemSpacing}
            orientation={Gtk.Orientation.HORIZONTAL}
        >
            <For each={items}>
                {(item) => <TrayButton item={item} />}
            </For>
        </box>
    );
}