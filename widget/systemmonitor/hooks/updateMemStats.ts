import { setMemoryStats } from "../config/constants";
import { getMemStats } from "../utils/getters";

export async function updateMemStats(): Promise<void> {
    const stats = await getMemStats();
    setMemoryStats(stats);
}