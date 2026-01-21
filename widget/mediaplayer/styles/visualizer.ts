import { Gdk, Gtk } from "ags/gtk4";

export function initializeVisualizerStyles() {
    const css = `
        .waveform .bar {
            min-height: 4px;
            transition: min-height 50ms ease-out;
        }
    `;

    const provider = new Gtk.CssProvider();
    provider.load_from_data(css, -1);
    Gtk.StyleContext.add_provider_for_display(
        Gdk.Display.get_default()!,
        provider,
        Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION
    );
}