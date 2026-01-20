import { Gdk, Gtk } from "ags/gtk4";

export const VISUALIZER_CONFIG = {
    BARS: 40,
    MIN_DURATION: 1.5,
    MAX_DURATION: 3.0,
};

export function initializeVisualizerStyles() {
    const { BARS, MIN_DURATION, MAX_DURATION } = VISUALIZER_CONFIG;

    let css = `
        @keyframes equalizer {
            0% { min-height: 4px; }
            20% { min-height: 12px; }
            40% { min-height: 8px; }
            60% { min-height: 18px; }
            80% { min-height: 10px; }
            100% { min-height: 4px; }
        }
        
        /* Only animate when the parent has the .playing class */
        .waveform.playing .bar {
            animation-name: equalizer;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
        }
    `;

    for (let i = 0; i < BARS; i++) {
        const range = MAX_DURATION - MIN_DURATION;
        const duration = (Math.random() * range + MIN_DURATION).toFixed(2);
        css += ` .bar-${i} { animation-duration: ${duration}s; } `;
    }

    const provider = new Gtk.CssProvider();
    provider.load_from_data(css, -1);
    Gtk.StyleContext.add_provider_for_display(
        Gdk.Display.get_default()!,
        provider,
        Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION
    );
}