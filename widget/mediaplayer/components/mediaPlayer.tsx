import AstalMpris from "gi://AstalMpris?version=0.1";
import Gtk from "gi://Gtk?version=4.0";
import { usePlayerBindings } from "../hooks/usePlayerBinding";
import { PlayerInfo } from "./playerInfo";
import { PlayerControls } from "./playerControls";
import { ProgressSection } from "./progressSection";

interface MediaPlayerProps {
    player: AstalMpris.Player | null;
}

/**
 * Main media player component
 * Orchestrates all sub-components and player state
 */
export function MediaPlayer({ player }: MediaPlayerProps) {
    const bindings = usePlayerBindings(player);

    return (
        <box class="player">
            <box class="content" orientation={Gtk.Orientation.VERTICAL} hexpand>
                
                {/* Header: Info & Controls */}
                <box class="header" spacing={10} hexpand>
                    <PlayerInfo 
                        title={bindings.title} 
                        artist={bindings.artist} 
                    />
                    
                    <PlayerControls
                        player={player}
                        playbackStatus={bindings.playbackStatus}
                        canPrevious={bindings.canPrevious}
                        canControl={bindings.canControl}
                        canNext={bindings.canNext}
                    />
                </box>

                {/* Progress Section */}
                <ProgressSection
                    player={player}
                    length={bindings.length}
                    position={bindings.position}
                    canSeek={bindings.canSeek}
                />
            </box>
        </box>
    );
}