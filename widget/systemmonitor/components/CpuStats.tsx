import { Gtk } from "ags/gtk4";
import { Graph } from "../utils/graph";
import { cpuStats } from "../config/constants";

export function CpuStats() {
    return (
        <box class="metric-row" orientation={Gtk.Orientation.VERTICAL} spacing={4}>
            <box valign={Gtk.Align.CENTER}>
                <image class="icon" iconName="custom-cpu-symbolic" />
                <label class="label" label="CPU" />
                <Graph data={cpuStats} color="#00ff00" />
                <box orientation={Gtk.Orientation.VERTICAL}>
                    <label class="value" label={cpuStats((stats: any) => ` ${stats.usage}% `)} />
                    <label class="temp" label={cpuStats((stats: any) => stats.temp > 0 ? ` ${stats.temp}°C` : ' N/A')} />
                </box>
            </box>
        </box>
    )
}

