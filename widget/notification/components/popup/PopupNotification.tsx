import Gtk from "gi://Gtk?version=4.0";
import { createState } from "ags";
import { timeout } from "ags/time";
import { PopupNotificationProps } from "../../types";
import { TIMING } from "../../config/constants";
import { NotificationCard } from "../core/NotificationCard";
import { NotificationTimer } from "../../hooks/useNotificationTimer";

export function PopupNotification({
    n,
    showActions = true,
    timeout: timeoutDuration = TIMING.popupTimeout,
    position = "top",
    margin = 8,
    onHide,
}: PopupNotificationProps) {
    const [revealed, setRevealed] = createState(false);

    let timer: NotificationTimer | null = null;

    const handleTimerTick = () => {
        if (!timer) return;

        if (timer.getTimeLeft() > 0) {
            if (!revealed) {
                setRevealed(true);
            }
        } else {
            setRevealed(false);
            timeout(TIMING.dismissDelay, () => {
                if (onHide) onHide(n);
                timer?.stop();
            });
        }
    };

    timer = new NotificationTimer(timeoutDuration, handleTimerTick);
    timer.start();

    const handleClose = () => {
        timer?.forceEnd();
    };

    const handleMouseEnter = () => {
        timer?.pause();
    };

    const handleMouseLeave = () => {
        timer?.resume();
    };

    return (
        <revealer
            transitionType={
                position === "top"
                    ? Gtk.RevealerTransitionType.SLIDE_DOWN
                    : Gtk.RevealerTransitionType.SLIDE_UP
            }
            transitionDuration={TIMING.revealDuration}
            revealChild={revealed}
        >
            <Gtk.EventControllerMotion
                onEnter={handleMouseEnter}
                onLeave={handleMouseLeave}
            />
            <NotificationCard
                n={n}
                showActions={showActions}
                onClose={handleClose}
                marginTop={margin}
                marginBottom={margin}
            />
        </revealer>
    );
}