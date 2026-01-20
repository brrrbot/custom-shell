export interface CpuStatsProps {
    usage: number;
    temp: number;
}

export interface GpuStatsProps {
    usage: number;
    temp: number;
    memUsed: number;
    memTotal: number;
}

export interface MemoryStatsProps {
    used: number;
    total: number;
    percent: number;
}

export interface NetworkStatsProps {
    download: number;
    upload: number;
}