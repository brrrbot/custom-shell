import { TIMING } from "../config/constants";
import { TimerCallback, INotificationTimer } from "../types";

export class NotificationTimer implements INotificationTimer {
    private timeLeft: number;
    private interval: ReturnType<typeof setInterval> | null = null;
    private callback: TimerCallback;
    private isPaused: boolean = false;

    constructor(duration: number, callback: TimerCallback) {
        this.timeLeft = duration;
        this.callback = callback;
    }

    start(): void {
        if (this.interval) return;

        this.interval = setInterval(() => {
            if (!this.isPaused) {
                this.timeLeft -= TIMING.timerInterval;
                this.callback();

                if (this.timeLeft <= 0) {
                    this.stop();
                }
            }
        }, TIMING.timerInterval) as any;
    }

    pause(): void {
        this.isPaused = true;
    }

    resume(): void {
        this.isPaused = false;
    }

    stop(): void {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    forceEnd(): void {
        this.timeLeft = 0;
        this.callback();
    }

    getTimeLeft(): number {
        return this.timeLeft;
    }
}

export function useNotificationTimer(
    duration: number,
    callback: TimerCallback
): NotificationTimer {
    return new NotificationTimer(duration, callback);
}