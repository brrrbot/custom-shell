import AstalMpris from "gi://AstalMpris?version=0.1";
import Gtk from "gi://Gtk?version=4.0";

interface PlayerControlsProps {
    player: AstalMpris.Player | null;
    playbackStatus: any;
    canPrevious: any;
    canControl: any;
    canNext: any;
}

/**
 * Media player control buttons (previous, play/pause, next)
 */
export function PlayerControls({
    player,
    playbackStatus,
    canPrevious,
    canControl,
    canNext,
}: PlayerControlsProps) {
    const getPlayIcon = () => {
        if (playbackStatus && typeof playbackStatus !== "string") {
            return playbackStatus.as((p: AstalMpris.PlaybackStatus) => 
                p === AstalMpris.PlaybackStatus.PLAYING 
                    ? "media-playback-pause-symbolic" 
                    : "media-playback-start-symbolic"
            );
        }
        return "media-playback-start-symbolic";
    };

    return (
        <box class="controls" spacing={5} valign={Gtk.Align.CENTER}>
            <button 
                class="btn" 
                onClicked={() => player?.previous()} 
                sensitive={canPrevious}
            >
                <image iconName="media-skip-backward-symbolic" />
            </button>
            
            <button 
                class="btn play" 
                onClicked={() => player?.play_pause()} 
                sensitive={canControl}
            >
                <image iconName={getPlayIcon()} />
            </button>
            
            <button 
                class="btn" 
                onClicked={() => player?.next()} 
                sensitive={canNext}
            >
                <image iconName="media-skip-forward-symbolic" />
            </button>
        </box>
    );
}