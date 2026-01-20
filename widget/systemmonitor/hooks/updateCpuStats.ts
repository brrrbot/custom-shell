import { setCpuStats } from "../config/constants";
import { getCpuStats } from "../utils/getters";

export async function updateCpuStats(): Promise<void> {
    const stats = await getCpuStats();
    setCpuStats(stats);
}