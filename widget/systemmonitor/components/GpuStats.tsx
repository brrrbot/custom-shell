import { Gtk } from "ags/gtk4";
import { gpuStats } from "../config/constants";
import { Graph } from "../utils/graph";

export function GpuStats() {
    return (
        <box class="metric-row" orientation={Gtk.Orientation.VERTICAL} spacing={4}>
            <box valign={Gtk.Align.CENTER}>
                <image class="icon" iconName="custom-gpu-symbolic" />
                <label class="label" label="GPU" />
                <Graph data={gpuStats} color="#ff00ff" />
                <box orientation={Gtk.Orientation.VERTICAL}>
                    <label class="value" label={gpuStats((stats: any) => ` ${stats.usage}% `)} />
                    <label class="temp" label={gpuStats((stats: any) => stats.temp > 0 ? ` ${stats.temp}°C` : ' N/A')} />
                </box>
            </box>
        </box>
    )
}