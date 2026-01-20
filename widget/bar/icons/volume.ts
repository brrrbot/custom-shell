import { VOLUME_THRESHOLDS } from "../config/constants";
import { VolumeIconConfig } from "../types";

export function getVolumeIcon({ volume, isMuted }: VolumeIconConfig): string {
  if (isMuted || volume === 0) {
    return "volume-mute-symbolic";
  }
  if (volume <= VOLUME_THRESHOLDS.LOW) {
    return "volume-low-symbolic";
  }
  if (volume <= VOLUME_THRESHOLDS.MEDIUM) {
    return "volume-medium-symbolic";
  }
  return "volume-high-symbolic";
}