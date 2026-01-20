import { Astal, Gdk, Gtk } from "ags/gtk4";
import { execAsync } from "ags/process";
import { createState } from "ags";

// Configuration
const UPDATE_INTERVAL = 1000;
const GRAPH_UPDATE_INTERVAL = 500; // Redraw graphs more frequently for smooth animation
const SCRIPT_PATH = `${SRC}/widget/systemmonitor/scripts`;
const HISTORY_LENGTH = 30; // Number of data points to keep

// State management with history - INITIALIZE WITH HISTORY
const [cpuStats, setCpuStats] = createState({
    usage: 0,
    temp: 0,
    history: Array(HISTORY_LENGTH).fill(0)
});
const [gpuStats, setGpuStats] = createState({
    usage: 0,
    temp: 0,
    memUsed: 0,
    memTotal: 0,
    history: Array(HISTORY_LENGTH).fill(0)
});
const [memoryStats, setMemoryStats] = createState({
    used: 0,
    total: 0,
    percent: 0,
    history: Array(HISTORY_LENGTH).fill(0)
});

// Helper function to run bash scripts
async function execScript(scriptName: string) {
    try {
        const result = await execAsync(`bash ${SCRIPT_PATH}/${scriptName}`);
        return result;
    } catch (error) {
        console.error(`Error executing ${scriptName}:`, error);
        return "";
    }
}

// Helper to update history array
function updateHistory(current: number[], newValue: number): number[] {
    return [...current.slice(1), newValue];
}

async function updateCPU() {
    const output = await execScript('cpu.sh');
    const [usage, temp] = output.trim().split('\n');
    const usageValue = parseInt(usage) || 0;

    // Get current state
    const current = cpuStats;

    setCpuStats({
        usage: usageValue,
        temp: parseInt(temp) || 0,
        history: updateHistory(current.get().history || Array(HISTORY_LENGTH).fill(0), usageValue)
    });
}

async function updateGPU() {
    const output = await execScript('gpu.sh');
    const [usage, temp, memUsed, memTotal] = output.trim().split(' ');
    const usageValue = parseInt(usage) || 0;

    // Get current state
    const current = gpuStats;

    setGpuStats({
        usage: usageValue,
        temp: parseInt(temp) || 0,
        memUsed: parseInt(memUsed) || 0,
        memTotal: parseInt(memTotal) || 0,
        history: updateHistory(current.get().history || Array(HISTORY_LENGTH).fill(0), usageValue)
    });
}

async function updateMemory() {
    const output = await execScript('memory.sh');
    const [used, total, percent] = output.trim().split(' ');
    const percentValue = parseInt(percent) || 0;

    // Get current state
    const current = memoryStats;

    setMemoryStats({
        used: parseInt(used) || 0,
        total: parseInt(total) || 0,
        percent: percentValue,
        history: updateHistory(current.get().history || Array(HISTORY_LENGTH).fill(0), percentValue)
    });
}

async function updateAllStats() {
    await Promise.all([
        updateCPU(),
        updateGPU(),
        updateMemory(),
    ]);
}

// Graph component using DrawingArea
function Graph({ data, color = "#00ff00", height = 40 }: {
    data: any,
    color?: string,
    height?: number
}) {
    const drawing = new Gtk.DrawingArea();
    drawing.set_content_width(200);
    drawing.set_content_height(height);

    // Set up the draw function
    drawing.set_draw_func((area, cr, width, h) => {
        const history = data?.get().history || Array(HISTORY_LENGTH).fill(0);

        // Clear background
        cr.setSourceRGBA(0, 0, 0, 0.3);
        cr.rectangle(0, 0, width, h);
        cr.fill();

        // Draw graph with dots/blocks
        cr.setSourceRGB(
            parseInt(color.slice(1, 3), 16) / 255,
            parseInt(color.slice(3, 5), 16) / 255,
            parseInt(color.slice(5, 7), 16) / 255
        );

        const step = width / history.length;
        const dotSize = Math.max(2, step * 0.8); // Size of each dot/block

        // Draw each point as a small rectangle/dot
        for (let i = 0; i < history.length; i++) {
            const x = i * step;
            const value = history[i] / 100; // Normalize to 0-1
            const barHeight = value * h;
            
            // Draw vertical bar from bottom up (like btop)
            cr.rectangle(x, h - barHeight, dotSize, barHeight);
            cr.fill();
        }
    });

    setInterval(() => drawing.queue_draw(), GRAPH_UPDATE_INTERVAL);

    return drawing;
}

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
            <box class="monitor card fancy-card" orientation={Gtk.Orientation.VERTICAL} spacing={8}>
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

                <box class="metric-row" orientation={Gtk.Orientation.VERTICAL} spacing={4}>
                    <box valign={Gtk.Align.CENTER}>
                        <image class="icon" iconName="custom-memory-symbolic" />
                        <label class="label" label="Memory" />
                        <Graph data={memoryStats} color="#00ffff" />
                        {/* <box orientation={Gtk.Orientation.VERTICAL} valign={Gtk.Align.CENTER} halign={Gtk.Align.CENTER} hexpand>
                            <label class="value" label={memoryStats((stats: any) => ` ${stats.percent}% `)} />
                            <label class="value" label={memoryStats((stats: any) => ` ${stats.used}/${stats.total}MB`)} />
                        </box> */}
                    </box>
                </box>
            </box>
        </window>
    );

    // Clean up interval when window is destroyed
    window.connect("destroy", () => {
        clearInterval(intervalId);
    });

    return window;
}