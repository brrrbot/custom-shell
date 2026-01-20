export interface CpuStatsProps {
    usage: number;
    temp: number;
    history: number[];
}

export interface GpuStatsProps {
    usage: number;
    temp: number;
    memUsed: number;
    memTotal: number;
    history: number[];
}

export interface MemoryStatsProps {
    used: number;
    total: number;
    percent: number;
    history: number[];
}

export interface NetworkStatsProps {
    download: number;
    upload: number;
}