import { Gtk } from "ags/gtk4";
import { AppItemProps } from "../types";

export function AppItem({app, index, onLaunch}: AppItemProps) {
    return (
        <button
            class="app-item"
            onClicked={() => onLaunch(app)}
        >
            <box spacing={12}>
                <image iconName={app.iconName} />
                <label
                    class={"app-name"}
                    label={app.name}
                    maxWidthChars={40}
                    wrap
                    xalign={0}
                />
                <label
                    class={"shortcut-label"}
                    hexpand
                    halign={Gtk.Align.END}
                    label={index((i) => `Alt + ${i as number + 1}`)}
                />
            </box>
        </button>
    );
}