import { createState } from "ags";

export const GRAPH_HISTORY_LENGTH = 30;
export const UPDATE_INTERVAL = 1000;
export const SCRIPT_PATH = `${SRC}/widget/systemmonitor/scripts`;
export const [cpuStats, setCpuStats] = createState({ usage: 0, temp: 0, history: Array(GRAPH_HISTORY_LENGTH).fill(0) });
export const [gpuStats, setGpuStats] = createState({ usage: 0, temp: 0, memUsed: 0, memTotal: 0, history: Array(GRAPH_HISTORY_LENGTH).fill(0) });
export const [memoryStats, setMemoryStats] = createState({ used: 0, total: 0, percent: 0, history: Array(GRAPH_HISTORY_LENGTH).fill(0) });
export const [networkStats, setNetworkStats] = createState({ download: 0, upload: 0 });