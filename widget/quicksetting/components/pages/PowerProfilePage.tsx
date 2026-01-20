import { Gtk } from "ags/gtk4";
import { createBinding } from "ags";
import { powerProfiles } from "../../utils/instances";
import { PageProps, ProfileType } from "../../types";
import { ICONS, UI_CONFIG, POWER_PROFILE_CONFIG, ANIMATION_CONFIG } from "../../config/constants";

export function PowerProfilePage({ onBack }: PageProps) {
    const activeProfile = createBinding(powerProfiles, "active_profile");

    let profileTimeout: any = null;

    const getSliderValue = (profile: ProfileType): number => {
        return POWER_PROFILE_CONFIG.PROFILE_MAP[profile]?.value ?? 1;
    };

    const setProfileFromSlider = (value: number) => {
        if (profileTimeout) clearTimeout(profileTimeout);

        profileTimeout = setTimeout(() => {
            const roundedValue = Math.round(value);
            const profile = POWER_PROFILE_CONFIG.PROFILES[roundedValue];

            if (profile && powerProfiles.active_profile !== profile) {
                powerProfiles.active_profile = profile;
            }
        }, ANIMATION_CONFIG.SLIDER_DEBOUNCE_MS);
    };

    return (
        <box orientation={Gtk.Orientation.VERTICAL} spacing={UI_CONFIG.COMPONENT_SPACING}>
            {/* Header with back button */}
            <centerbox
                startWidget={
                    <button onClicked={onBack}>
                        <box orientation={Gtk.Orientation.HORIZONTAL} spacing={UI_CONFIG.COMPONENT_SPACING}>
                            <image iconName={ICONS.BACK} />
                            <label label="Power Profiles" css="font-weight: bold; font-size: 16px;" />
                        </box>
                    </button> as Gtk.Widget
                }
            />

            {/* Current profile display */}
            <box spacing={UI_CONFIG.COMPONENT_SPACING}>
                <image
                    iconName={activeProfile(ap =>
                        POWER_PROFILE_CONFIG.PROFILE_MAP[ap as ProfileType].icon
                    )}
                />
                <label
                    label={activeProfile(ap =>
                        POWER_PROFILE_CONFIG.PROFILE_MAP[ap as ProfileType].label
                    )}
                />
            </box>

            {/* Profile selection slider */}
            <slider
                hexpand
                min={0}
                max={2}
                step={1}
                value={activeProfile(ap => getSliderValue(ap as ProfileType))}
                onValueChanged={(self) => setProfileFromSlider(self.value)}
                drawValue={false}
                round_digits={0}
            />
        </box>
    );
}