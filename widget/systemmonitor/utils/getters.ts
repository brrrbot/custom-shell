import { cpuStats, gpuStats, GRAPH_HISTORY_LENGTH, memoryStats } from "../config/constants";
import { CpuStatsProps, GpuStatsProps, MemoryStatsProps, NetworkStatsProps } from "../types";
import { execScript, updateHistory } from "./helpers";

export async function getCpuStats(): Promise<CpuStatsProps> {
    const output = await execScript("cpu.sh");
    const [usage, temp] = output.trim().split('\n');
    const usageValue = parseInt(usage) || 0;
    
    // Get current state
    const current = cpuStats;

    return {
        usage: parseInt(usage),
        temp: parseInt(temp),
        history: updateHistory(current.get().history || Array(GRAPH_HISTORY_LENGTH).fill(0), usageValue),
    }
}

export async function getGpuStats(): Promise<GpuStatsProps> {
    const output = await execScript("gpu.sh");
    const [usage, temp, memUsed, memTotal] = output.trim().split(' ');
    const usageValue = parseInt(usage) || 0;

    // Get current state
    const current = gpuStats;

    return {
        usage: parseInt(usage),
        temp: parseInt(temp),
        memUsed: parseInt(memUsed),
        memTotal: parseInt(memTotal),
        history: updateHistory(current.get().history || Array(GRAPH_HISTORY_LENGTH).fill(0), usageValue),
    }
}

export async function getMemStats(): Promise<MemoryStatsProps> {
    const output = await execScript('memory.sh');
    const [used, total, percent] = output.trim().split(' ');
    const percentValue = parseInt(percent) || 0;

    // Get current state
    const current = memoryStats;

    return {
        used: parseInt(used),
        total: parseInt(total),
        percent: parseInt(percent),
        history: updateHistory(current.get().history || Array(GRAPH_HISTORY_LENGTH).fill(0), percentValue),
    }
}

export async function getNetworkStats(): Promise<NetworkStatsProps> {
    const output = await execScript('network.sh');
    const [download, upload] = output.trim().split(' ');

    return {
        download: parseInt(download),
        upload: parseInt(upload),
    }
}