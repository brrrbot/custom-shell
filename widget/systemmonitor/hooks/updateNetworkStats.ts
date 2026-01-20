import { setNetworkStats } from "../config/constants";
import { getNetworkStats } from "../utils/getters";

export async function updateNetStats(): Promise<void> {
    const stats = await getNetworkStats();
    setNetworkStats(stats);
}