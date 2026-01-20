import { execAsync } from "ags/process";
import { SCRIPT_PATH } from "../config/constants";

export async function execScript(scriptName: string): Promise<string> {
    try {
        const result = await execAsync(`bash ${SCRIPT_PATH}/${scriptName}`);
        return result;
    } catch (error) {
        console.error(`Error executing ${scriptName}:`, error);
        return "";
    }
}

export function updateHistory(current: number[], newValue: number): number[] {
    return [...current.slice(1), newValue];
}