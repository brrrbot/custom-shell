import { For } from "ags";
import { useClients } from "../hooks/useClient";
import { TASKBAR_CONFIG } from "../config/constants";
import TaskButton from "./TaskButton";
import { Gtk } from "ags/gtk4";

/**
 * Renders a horizontal list of all open windows
 */
export default function TaskBar() {
    const clients = useClients();

    return (
        <box
            orientation={Gtk.Orientation.HORIZONTAL}
            spacing={TASKBAR_CONFIG.buttonSpacing}
        >
            <For each={clients}>
                {(client) => <TaskButton client={client} />}
            </For>
        </box>
    );
}