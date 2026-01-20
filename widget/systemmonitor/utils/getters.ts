import { CpuStatsProps, GpuStatsProps, MemoryStatsProps, NetworkStatsProps } from "../types";
import { execScript } from "./helpers";

export async function getCpuStats(): Promise<CpuStatsProps> {
    const output = await execScript("cpu.sh");
    const [usage, temp] = output.trim().split('\n');

    return {
        usage: parseInt(usage),
        temp: parseInt(temp),
    }
}

export async function getGpuStats(): Promise<GpuStatsProps> {
    const output = await execScript("gpu.sh");
    const [usage, temp, memUsed, memTotal] = output.trim().split(' ');

    return {
        usage: parseInt(usage),
        temp: parseInt(temp),
        memUsed: parseInt(memUsed),
        memTotal: parseInt(memTotal),
    }
}

export async function getMemStats(): Promise<MemoryStatsProps> {
    const output = await execScript('memory.sh');
    const [used, total, percent] = output.trim().split(' ');

    return {
        used: parseInt(used),
        total: parseInt(total),
        percent: parseInt(percent),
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