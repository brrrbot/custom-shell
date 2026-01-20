import Gtk from "gi://Gtk?version=4.0";
import Pango from "gi://Pango?version=1.0";

interface PlayerInfoProps {
    title: any;
    artist: any;
}

/**
 * Display track title and artist information
 */
export function PlayerInfo({ title, artist }: PlayerInfoProps) {
    // Handle both static strings and bindings
    const safeTitle = typeof title === "string" 
        ? title 
        : title.as((t: string) => t || "Unknown Track");
    
    const safeArtist = typeof artist === "string" 
        ? artist 
        : artist.as((a: string) => a || "Unknown Artist");

    return (
        <box 
            class="info" 
            orientation={Gtk.Orientation.VERTICAL} 
            spacing={0} 
            hexpand 
            valign={Gtk.Align.CENTER}
        >
            <label
                class="primary"
                label={safeTitle}
                halign={Gtk.Align.START}
                ellipsize={Pango.EllipsizeMode.END}
            />
            <label
                class="secondary"
                label={safeArtist}
                halign={Gtk.Align.START}
                ellipsize={Pango.EllipsizeMode.END}
            />
        </box>
    );
}