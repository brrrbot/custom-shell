import { setGpuStats } from "../config/constants";
import { getGpuStats } from "../utils/getters";

export async function updateGpuStats(): Promise<void> {
    const stats = await getGpuStats();
    setGpuStats(stats);
}