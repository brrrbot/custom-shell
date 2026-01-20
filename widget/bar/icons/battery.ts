import { BATTERY_THRESHOLDS } from "../config/constants";

export function getBatteryIcon(percentage: number, isCharging: boolean): string {
  if (isCharging) {
    return "custom-battery-charging-symbolic";
  }
  
  if (percentage >= BATTERY_THRESHOLDS.FULL) {
    return "custom-battery-full-symbolic";
  }
  if (percentage >= BATTERY_THRESHOLDS.MEDIUM) {
    return "custom-battery-medium-symbolic";
  }
  if (percentage >= BATTERY_THRESHOLDS.LOW) {
    return "custom-battery-low-symbolic";
  }
  if (percentage >= BATTERY_THRESHOLDS.EMPTY) {
    return "custom-battery-empty-symbolic";
  }
  if (percentage >= BATTERY_THRESHOLDS.CRITICAL) {
    return "custom-battery-critical-symbolic";
  }
  
  return "power-plug-symbolic";
}