import { updateCpuStats } from "./updateCpuStats";
import { updateGpuStats } from "./updateGpuStats";
import { updateMemStats } from "./updateMemStats";
import { updateNetStats } from "./updateNetworkStats";

export async function updateAllStats(): Promise<void> {
    await Promise.all([
        updateCpuStats(),
        updateGpuStats(),
        updateMemStats(),
        updateNetStats(),
    ]);
}