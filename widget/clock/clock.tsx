import Gtk from "gi://Gtk?version=4.0"
import GLib from "gi://GLib"
import Astal from "gi://Astal?version=4.0"
import app from "ags/gtk4/app"
import { createPoll } from "ags/time"
import { Gdk } from "ags/gtk4"

const time = createPoll(GLib.DateTime.new_now_local(), 1000, () => 
    GLib.DateTime.new_now_local()
);

function ClockLabel({ format, className }: { format: string; className: string }) {
    return (
        <label
            class={className}
            css="font-family: 'Inter', 'SF Pro Display', -apple-system, system-ui, sans-serif; font-weight: 300;"
            label={time.as(t => t.format(format) || "")}
            halign={Gtk.Align.END}
        />
    );
}

function ClockDisplay() {
    return (
        <box 
            class="digital-clock" 
            orientation={Gtk.Orientation.VERTICAL} 
            halign={Gtk.Align.END}
        >
            <ClockLabel format="%d-%m-%Y %a" className="clock-date" />
            <ClockLabel format="%H:%M:%S" className="clock-time" />
        </box>
    );
}

export default function DesktopClock(gdkmonitor?: Gdk.Monitor) {
    const { TOP } = Astal.WindowAnchor;
    const { IGNORE } = Astal.Exclusivity;

    return (
        <window
            name="desktop-clock"
            class="desktop-clock-window"
            gdkmonitor={gdkmonitor}
            exclusivity={IGNORE} 
            anchor={TOP}
            layer={Astal.Layer.TOP}
            application={app}
            visible={true}
            marginTop={5}
        >
            <ClockDisplay />
        </window>
    );
}