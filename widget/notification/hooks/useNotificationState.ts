import { createBinding } from "gnim";
import { notifd } from "../utils";
import AstalNotifd from "gi://AstalNotifd?version=0.1";

export function useDndState() {
    return createBinding(notifd, "dontDisturb");
}

export function useNotifications() {
    return createBinding(notifd, "notifications");
}

export function useNotificationCount() {
    return createBinding(notifd, "notifications").as(
        (notifs) => notifs.length
    );
}

export function useSortedNotifications() {
    return createBinding(notifd, "notifications").as((notifs) =>
        notifs.sort((a, b) => b.time - a.time)
    );
}

export function toggleDnd(): void {
    notifd.set_dont_disturb(!notifd.dontDisturb);
}

export function clearAllNotifications(): void {
    const notifs = notifd.get_notifications();
    notifs.forEach((n) => n.dismiss());
}

export function getNotification(id: number): AstalNotifd.Notification | null {
    return notifd.get_notification(id);
}