import { createBinding, With } from "ags";
import { Astal, Gdk } from "ags/gtk4";
import { mpris } from "./utils/mpris";
import { initializeVisualizerStyles } from "./styles/visualizer";
import { MediaPlayer } from "./components/mediaPlayer";

// Initialize CSS animations for visualizer
initializeVisualizerStyles();

/**
 * Window configuration constants
 */
const WINDOW_CONFIG = {
    MARGIN_BOTTOM: 5,
    MARGIN_LEFT: 10,
};

/**
 * Main media player window component
 */
export function MediaPlayerWindow(gdkmonitor: Gdk.Monitor) {
    const { LEFT, BOTTOM } = Astal.WindowAnchor;
    const players = createBinding(mpris, "players");

    return (
        <window
            name="MediaPlayer"
            gdkmonitor={gdkmonitor}
            anchor={BOTTOM | LEFT}
            exclusivity={Astal.Exclusivity.EXCLUSIVE}
            visible={true}
            class="media-window" 
            marginBottom={WINDOW_CONFIG.MARGIN_BOTTOM}
            marginLeft={WINDOW_CONFIG.MARGIN_LEFT}
        >
            <box class="container" css="padding: 1px;">
                <With value={players}>
                    {(playerList) => (
                        <MediaPlayer 
                            player={playerList.length > 0 ? playerList[0] : null} 
                        />
                    )}
                </With>
            </box>
        </window>
    );
}