import { Gtk } from "ags/gtk4";
import { GRAPH_HISTORY_LENGTH, UPDATE_INTERVAL } from "../config/constants";

// Graph component using DrawingArea
export function Graph({ data, color = "#00ff00", height = 40 }: {
    data: any,
    color?: string,
    height?: number
}) {
    const drawing = new Gtk.DrawingArea();
    drawing.set_content_width(200);
    drawing.set_content_height(height);

    // Set up the draw function
    drawing.set_draw_func((area, cr, width, h) => {
        const history = data?.get().history || Array(GRAPH_HISTORY_LENGTH).fill(0);

        // Clear background
        cr.setSourceRGBA(0, 0, 0, 0.3);
        cr.rectangle(0, 0, width, h);
        cr.fill();

        // Draw graph with dots/blocks
        cr.setSourceRGB(
            parseInt(color.slice(1, 3), 16) / 255,
            parseInt(color.slice(3, 5), 16) / 255,
            parseInt(color.slice(5, 7), 16) / 255
        );

        const step = width / history.length;
        const dotSize = Math.max(2, step * 0.8); // Size of each dot/block

        // Draw each point as a small rectangle/dot
        for (let i = 0; i < history.length; i++) {
            const x = i * step;
            const value = history[i] / 100; // Normalize to 0-1
            const barHeight = value * h;
            
            // Draw vertical bar from bottom up (like btop)
            cr.rectangle(x, h - barHeight, dotSize, barHeight);
            cr.fill();
        }
    });

    setInterval(() => drawing.queue_draw(), UPDATE_INTERVAL);

    return drawing;
}