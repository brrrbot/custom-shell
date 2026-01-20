import { BRIGHTNESS_THRESHOLDS } from "../config/constants";

export function getBrightnessIcon(level: number): string {
  if (level === 0) {
    return "custom-brightness-off-symbolic";
  }
  if (level < BRIGHTNESS_THRESHOLDS.LOW) {
    return "custom-brightness-low-symbolic";
  }
  if (level < BRIGHTNESS_THRESHOLDS.MEDIUM) {
    return "custom-brightness-medium-symbolic";
  }
  return "custom-brightness-high-symbolic";
}