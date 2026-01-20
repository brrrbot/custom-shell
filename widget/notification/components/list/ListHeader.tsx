import Gtk from "gi://Gtk?version=4.0";
import { ListHeaderProps } from "../../types";
import { CSS_CLASSES, ICONS, UI_CONFIG, TEXT } from "../../config/constants";
import {
    useDndState,
    useNotificationCount,
    toggleDnd,
    clearAllNotifications
} from "../../hooks/useNotificationState";

export function ListHeader({
    showArrow = false,
    onBackClick
}: ListHeaderProps) {
    const dnd = useDndState();
    const notifCount = useNotificationCount();

    return (
        <box class={CSS_CLASSES.header} spacing={UI_CONFIG.spacing}>
            {/* Optional back button */}
            {showArrow && (
                <button
                    cssClasses={[CSS_CLASSES.button, CSS_CLASSES.iconButton]}
                    focusOnClick={false}
                    onClicked={() => onBackClick?.()}
                >
                    <image
                        iconName={ICONS.back}
                        pixelSize={UI_CONFIG.iconSize}
                    />
                </button>
            )}

            {/* Title */}
            <label
                label={TEXT.listTitle}
                halign={Gtk.Align.START}
                cssClasses={[CSS_CLASSES.title]}
            />

            {/* Notification count */}
            <label
                label={notifCount((count) => `(${count})`)}
                cssClasses={[CSS_CLASSES.count]}
            />

            {/* Spacer */}
            <box hexpand />

            {/* DND toggle button */}
            <button
                cssClasses={[CSS_CLASSES.button, CSS_CLASSES.iconButton]}
                tooltipText={dnd((v) =>
                    v ? TEXT.dndTooltipEnabled : TEXT.dndTooltipDisabled
                )}
                focusOnClick={false}
                onClicked={() => toggleDnd()}
            >
                <image
                    halign={Gtk.Align.CENTER}
                    iconName={dnd((v) =>
                        v ? ICONS.notificationDisabled : ICONS.notification
                    )}
                    pixelSize={UI_CONFIG.iconSize}
                />
            </button>

            {/* Clear all button */}
            <button
                cssClasses={[CSS_CLASSES.button, CSS_CLASSES.iconButton]}
                focusOnClick={false}
                tooltipText={TEXT.clearAllTooltip}
                onClicked={() => clearAllNotifications()}
                sensitive={notifCount((count) => count > 0)}
            >
                <image
                    halign={Gtk.Align.CENTER}
                    iconName={ICONS.trash}
                    pixelSize={UI_CONFIG.iconSize}
                />
            </button>
        </box>
    );
}