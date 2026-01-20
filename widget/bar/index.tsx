import app from "ags/gtk4/app";
import { Astal, Gtk, Gdk } from "ags/gtk4";
import {
    BAR_HEIGHT,
    BAR_WIDTH_PERCENTAGE,
    BAR_MARGIN_TOP,
    BAR_MARGIN_RIGHT
} from "./config/constants";
import { StatusBar } from "./components/StatusBar";
import { getMonitorName, calculateBarWidth } from "./utils/monitor";

export default function Bar(gdkmonitor: Gdk.Monitor) {
    const { TOP, RIGHT } = Astal.WindowAnchor;

    const barWidth = calculateBarWidth(gdkmonitor, BAR_WIDTH_PERCENTAGE);
    const monitorName = getMonitorName(gdkmonitor);
    const quickSettingWindowName = `quick-setting-window-${monitorName}`;

    return (
        <window
            visible
            name={`bar-${monitorName}`}
            class="Bar"
            gdkmonitor={gdkmonitor}
            exclusivity={Astal.Exclusivity.EXCLUSIVE}
            anchor={TOP | RIGHT}
            marginTop={BAR_MARGIN_TOP}
            marginRight={BAR_MARGIN_RIGHT}
            layer={Astal.Layer.TOP}
            application={app}
        >
            <box
                cssName="centerbox"
                widthRequest={barWidth}
                heightRequest={BAR_HEIGHT}
                valign={Gtk.Align.FILL}
                halign={Gtk.Align.END}
            >
                <StatusBar quickSettingWindowName={quickSettingWindowName} />
            </box>
        </window>
    );
}