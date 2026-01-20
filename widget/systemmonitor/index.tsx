import { Gdk, Astal, Gtk } from "ags/gtk4";
import { UPDATE_INTERVAL } from "./config/constants";
import { updateAllStats } from "./hooks/updateAllStats";
import { CpuStats } from "./components/CpuStats";
import { GpuStats } from "./components/GpuStats";
import { MemStats } from "./components/MemStats";

export default function SystemMonitor(gdkmonitor: Gdk.Monitor) {
    const { TOP, LEFT } = Astal.WindowAnchor;

    // Initial update
    updateAllStats();

    // Set up periodic updates
    const intervalId = setInterval(() => {
        updateAllStats();
    }, UPDATE_INTERVAL);

    const window = (
        <window
            visible
            name="system-monitor"
            class="window"
            gdkmonitor={gdkmonitor}
            exclusivity={Astal.Exclusivity.NORMAL}
            anchor={TOP | LEFT}
            marginTop={5}
            marginLeft={10}
        >
            <box 
                class="monitor card fancy-card" 
                orientation={Gtk.Orientation.VERTICAL} 
                spacing={3}
            >
                <CpuStats />
                <GpuStats />
                <MemStats />
            </box>
        </window>
    );

    // Clean up interval when window is destroyed
    window.connect("destroy", () => {
        clearInterval(intervalId);
    });

    return window;
}