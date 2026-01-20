import AstalWp from "gi://AstalWp?version=0.1";
import { createBinding, createComputed, Accessor } from "ags";
import { getVolumeIcon } from "../icons/volume";

export interface VolumeState {
  icon: Accessor<string>;
}

export function useVolume(): VolumeState {
  const wp = AstalWp.get_default();
  const speaker = wp.audio.default_speaker;

  const speakerState = createComputed([
    createBinding(speaker, "volume"),
    createBinding(speaker, "mute")
  ]);

  return {
    icon: speakerState(([volume, isMuted]) =>
      getVolumeIcon({ volume: volume * 100, isMuted })
    ),
  };
}