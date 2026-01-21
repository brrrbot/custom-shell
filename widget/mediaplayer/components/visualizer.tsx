import AstalMpris from "gi://AstalMpris?version=0.1";
import AstalCava from "gi://AstalCava";
import Gtk from "gi://Gtk?version=4.0";
import { createBinding } from "ags";

interface VisualizerProps {
    player: AstalMpris.Player | null;
}

export function Visualizer({ player }: VisualizerProps) {
    const cava = AstalCava.get_default();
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
                const bars: Gtk.Box[] = [];
                
                // Create bars dynamically
                const values = cava?.get_values() || [];
                for (let i = 0; i < values.length; i++) {
                    const bar = new Gtk.Box({ 
                        valign: Gtk.Align.END, 
                        hexpand: true 
                    });
                    
                    bar.add_css_class("bar");
                    bar.add_css_class(`bar-${i}`);
                    
                    if (player) {
                        bar.add_css_class("active");
                    }

                    bars.push(bar);
                    self.append(bar);
                }

                // Update bars based on Cava values
                cava?.connect("notify::values", () => {
                    const values = cava.get_values();
                    const isPlaying = player?.playback_status === AstalMpris.PlaybackStatus.PLAYING;
                    
                    values.forEach((value, i) => {
                        if (bars[i]) {
                            const height = isPlaying ? Math.max(4, value * 50) : 4;
                            bars[i].set_size_request(-1, height);
                        }
                    });
                });
            }}
        />
    );
}