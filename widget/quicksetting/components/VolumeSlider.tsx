import { createBinding, For } from "ags";
import { audio } from "../utils/instances";
import { VolumeControlItem } from "./items/VolumeControlItem";
import { UI_CONFIG } from "../config/constants";

export function VolumeSlider() {
    const speakers = createBinding(audio, "speakers");
    const microphones = createBinding(audio, "microphones");

    return (
        <box orientation={1} spacing={UI_CONFIG.COMPONENT_SPACING}>
            {/* Output devices section */}
            <label label="Output Device" />
            <box orientation={1} spacing={UI_CONFIG.SMALL_SPACING}>
                <For each={speakers}>
                    {(speaker) => <VolumeControlItem device={speaker} isMicrophone={false} />}
                </For>
            </box>

            {/* Input devices section */}
            <label label="Input Device" />
            <box orientation={1} spacing={UI_CONFIG.SMALL_SPACING}>
                <For each={microphones}>
                    {(microphone) => <VolumeControlItem device={microphone} isMicrophone={true} />}
                </For>
            </box>
        </box>
    );
}