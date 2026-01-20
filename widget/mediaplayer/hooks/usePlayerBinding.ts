import AstalMpris from "gi://AstalMpris?version=0.1";
import { createBinding } from "ags";

export interface PlayerBindings {
    title: any;
    artist: any;
    length: any;
    position: any;
    playbackStatus: any;
    canSeek: any;
    canPrevious: any;
    canControl: any;
    canNext: any;
}

/**
 * Custom hook to create bindings for all player properties
 * Returns fallback values when no player is available
 */
export function usePlayerBindings(player: AstalMpris.Player | null): PlayerBindings {
    if (!player) {
        return {
            title: "No Media",
            artist: "Offline",
            length: 0,
            position: 0,
            playbackStatus: null,
            canSeek: false,
            canPrevious: false,
            canControl: false,
            canNext: false,
        };
    }

    return {
        title: createBinding(player, "title"),
        artist: createBinding(player, "artist"),
        length: createBinding(player, "length"),
        position: createBinding(player, "position"),
        playbackStatus: createBinding(player, "playback_status"),
        canSeek: createBinding(player, "canSeek"),
        canPrevious: createBinding(player, "can_go_previous"),
        canControl: createBinding(player, "can_control"),
        canNext: createBinding(player, "can_go_next"),
    };
}