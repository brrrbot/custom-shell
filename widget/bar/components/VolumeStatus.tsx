import { useVolume } from "../hooks/useVolume";
import { StatusIcon } from "./StatusIcon";

export function VolumeStatus() {
  const volume = useVolume();

  return <StatusIcon iconName={volume.icon} />;
}