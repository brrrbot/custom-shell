import { Gtk } from "ags/gtk4";
import { GRAPH_HISTORY_LENGTH, UPDATE_INTERVAL } from "../config/constants";

export function Graph({ data, color = "#00ff00", height = 24, width = 120 }: {
    data: any,
    color?: string,
    height?: number,
    width?: number
}) {
    const drawing = new Gtk.DrawingArea();
    drawing.set_content_width(width);
    drawing.set_content_height(height);
    
    drawing.add_css_class("graph-area");

    drawing.set_draw_func((area, cr, w, h) => {
        const history = data?.get().history || Array(GRAPH_HISTORY_LENGTH).fill(0);

        cr.setSourceRGBA(0, 0, 0, 0.3);
        cr.rectangle(0, 0, w, h);
        cr.fill();

        cr.setSourceRGB(
            parseInt(color.slice(1, 3), 16) / 255,
            parseInt(color.slice(3, 5), 16) / 255,
            parseInt(color.slice(5, 7), 16) / 255
        );

        const step = w / history.length;
        const dotSize = Math.max(1.5, step * 0.7);

        for (let i = 0; i < history.length; i++) {
            const x = i * step;
            const value = history[i] / 100;
            const barHeight = value * h;
            
            cr.rectangle(x, h - barHeight, dotSize, barHeight);
            cr.fill();
        }
    });

    setInterval(() => drawing.queue_draw(), UPDATE_INTERVAL);

    return drawing;
}