import { execAsync } from "ags/process";
import { appsInstance } from "./instances";
// import type { AstalHyprland } from "../types";

export async function executeCommand(command: string): Promise<void> {
    await execAsync(command);
}

export function findAppByClass(appClass: string) {
    const [app] = appsInstance.fuzzy_query(appClass);
    return app;
}

// export function generateTaskButtonStyle(
//     isActive: boolean,
//     minWidth: number,
//     padding: string
// ): string {
//     const baseStyle = `min-width: ${minWidth}px; padding: ${padding};`;
//     const activeStyle = isActive
//         ? " background: alpha(currentColor, 0.1);"
//         : "";
//     return baseStyle + activeStyle;
// }

export function getClientClass(client: any): string {
    return client.class || client.initialClass || "";
}