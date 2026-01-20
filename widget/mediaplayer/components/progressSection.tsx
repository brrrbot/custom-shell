import AstalMpris from "gi://AstalMpris?version=0.1";
import Gtk from "gi://Gtk?version=4.0";
import { lengthStr } from "../utils/formatters";
import { Visualizer } from "./visualizer";

interface ProgressSectionProps {
    player: AstalMpris.Player | null;
    length: any;
    position: any;
    canSeek: any;
}

/**
 * Progress section with visualizer, slider, and time labels
 */
export function ProgressSection({
    player,
    length,
    position,
    canSeek,
}: ProgressSectionProps) {
    // Handle both static values and bindings
    const safeLengthStr = typeof length === "number" 
        ? "0:00" 
        : length.as(lengthStr);
    
    const safePosStr = typeof position === "number" 
        ? "0:00" 
        : position.as(lengthStr);
    
    const safeLengthVal = typeof length === "number" 
        ? 100 
        : length.as((l: number) => l > 0 ? l : 100);

    return (
        <box 
            class="progress-section" 
            orientation={Gtk.Orientation.VERTICAL} 
            spacing={0} 
            hexpand
        >
            {/* Visualizer (Waveform) */}
            <box class="waveform-container" valign={Gtk.Align.END}>
                <Visualizer player={player} />
            </box>

            {/* Slider */}
            <slider
                class="slider"
                min={0}
                max={safeLengthVal}
                value={position}
                onValueChanged={(self) => {
                    if (player && self.get_data("is-dragging")) {
                        player.set_position(Math.round(self.value));
                    }
                }}
                sensitive={canSeek}
                hexpand
            />
            
            {/* Time Labels */}
            <box class="time" hexpand>
                <label class="label" label={safePosStr} />
                <box hexpand />
                <label class="label" label={safeLengthStr} />
            </box>
        </box>
    );
}