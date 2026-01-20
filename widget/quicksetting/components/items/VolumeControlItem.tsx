import { createBinding } from "ags";
import { VolumeControlItemProps } from "../../types";
import { ICONS, UI_CONFIG } from "../../config/constants";
import { formatVolumePercentage } from "../../utils/formatters";

export function VolumeControlItem({ device, isMicrophone }: VolumeControlItemProps) {
    const volume = createBinding(device, "volume");
    const mute = createBinding(device, "mute");

    const icon = isMicrophone ? ICONS.MICROPHONE : ICONS.SPEAKER;

    return (
        <box orientation={1} spacing={UI_CONFIG.SMALL_SPACING}>
            {/* Device info row */}
            <box orientation={0} spacing={UI_CONFIG.COMPONENT_SPACING} hexpand>
                <image iconName={icon} />
                <label label={device.description} hexpand />
                <label label={volume(v => formatVolumePercentage(v))} />
            </box>

            {/* Volume control row */}
            <box orientation={0} spacing={UI_CONFIG.COMPONENT_SPACING} hexpand>
                {/* Mute toggle button */}
                <button
                    onClicked={() => {
                        device.mute = !device.mute;
                    }}
                >
                    <image iconName={mute(m => m ? ICONS.VOLUME_MUTE : ICONS.VOLUME_HIGH)} />
                </button>

                {/* Volume slider */}
                <slider
                    hexpand
                    drawValue={false}
                    value={volume(v => Math.round(v * 100))}
                    onValueChanged={(self) => {
                        const percentage = Math.round(self.value);
                        device.volume = percentage / 100;
                    }}
                    min={0}
                    max={100}
                    round_digits={0}
                />
            </box>
        </box>
    );
}