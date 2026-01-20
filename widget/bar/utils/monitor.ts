import Gdk from "gi://Gdk?version=4.0";

export function getMonitorName(monitor: Gdk.Monitor): string {
    return monitor.get_connector() || monitor.get_model() || "0";
}

export function calculateBarWidth(monitor: Gdk.Monitor, widthPercentage: number): number {
    const geometry = monitor.get_geometry();
    return Math.floor(geometry.width * widthPercentage);
}