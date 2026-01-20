import AstalMpris from "gi://AstalMpris?version=0.1";
import Gtk from "gi://Gtk?version=4.0";
import { createBinding } from "ags";
import { VISUALIZER_CONFIG } from "../styles/visualizer";

interface VisualizerProps {
    player: AstalMpris.Player | null;
}

/**
 * Animated waveform visualizer component
 * Shows animated bars that respond to playback status
 */
export function Visualizer({ player }: VisualizerProps) {
    const playbackStatus = player 
        ? createBinding(player, "playback_status") 
        : null;

    return (
        <box
            class={playbackStatus ? playbackStatus.as(s => 
                s === AstalMpris.PlaybackStatus.PLAYING 
                    ? "waveform playing" 
                    : "waveform"
            ) : "waveform"}
            valign={Gtk.Align.END} 
            spacing={2}
            hexpand
            $={(self) => {
                // Dynamically create bars based on config
                for (let i = 0; i < VISUALIZER_CONFIG.BARS; i++) {
                    const bar = new Gtk.Box({ 
                        valign: Gtk.Align.END, 
                        hexpand: true 
                    });
                    
                    bar.add_css_class("bar");
                    bar.add_css_class(`bar-${i}`);
                    
                    if (player) {
                        bar.add_css_class("active");
                    }

                    self.append(bar);
                }
            }}
        />
    );
}