import { WIFI_STRENGTH_THRESHOLDS } from "../config/constants";
import { NetworkIconConfig } from "../types";

export function getNetworkIcon({ isConnected, strength }: NetworkIconConfig): string {
  if (!isConnected) {
    return "custom-wifi-off-symbolic";
  }

  if (strength >= WIFI_STRENGTH_THRESHOLDS.HIGH) {
    return "custom-wifi-high-symbolic";
  }
  if (strength >= WIFI_STRENGTH_THRESHOLDS.MEDIUM) {
    return "custom-wifi-medium-symbolic";
  }
  if (strength >= WIFI_STRENGTH_THRESHOLDS.LOW) {
    return "custom-wifi-low-symbolic";
  }
  if (strength >= WIFI_STRENGTH_THRESHOLDS.ZERO) {
    return "custom-wifi-zero-symbolic";
  }
  
  return "custom-wifi-zero-symbolic";
}