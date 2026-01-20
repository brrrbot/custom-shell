import { Gtk } from "ags/gtk4";
import { memoryStats } from "../config/constants";
import { Graph } from "../utils/graph";

export function MemStats() {
    return (
        <box class="metric-row" orientation={Gtk.Orientation.VERTICAL} spacing={4}>
            <box valign={Gtk.Align.CENTER}>
                <image class="icon" iconName="custom-memory-symbolic" />
                <label class="label" label="Memory" />
                <Graph data={memoryStats} color="#00ffff" />
                <box orientation={Gtk.Orientation.VERTICAL} valign={Gtk.Align.CENTER} halign={Gtk.Align.CENTER} hexpand>
                    <label class="value" label={memoryStats((stats: any) => ` ${stats.percent}% `)} />
                </box>
            </box>
        </box>
    )
}