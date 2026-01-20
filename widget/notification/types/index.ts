import { CCProps } from "ags";
import Adw from "gi://Adw?version=1";
import AstalNotifd from "gi://AstalNotifd?version=0.1";

export interface NotificationCardProps extends Partial<CCProps<Adw.Clamp, Adw.Clamp.ConstructorProps>> {
    n: AstalNotifd.Notification;
    showActions?: boolean;
    onClose: () => void;
}

export interface NotificationHeaderProps {
    n: AstalNotifd.Notification;
    onClose: () => void;
}

export interface NotificationContentProps {
    n: AstalNotifd.Notification;
}

export interface NotificationActionsProps {
    n: AstalNotifd.Notification;
    onClose: () => void;
    visible?: boolean;
}

export interface PopupNotificationProps {
    n: AstalNotifd.Notification;
    showActions?: boolean;
    timeout?: number;
    position?: "top" | "bottom";
    margin?: number;
    onHide?: (notification: AstalNotifd.Notification) => void;
}

export interface NotificationListProps {
    showHeader?: boolean;
    showArrow?: boolean;
    width?: number;
    onBackClick?: () => void;
}

export interface ListHeaderProps {
    showArrow?: boolean;
    onBackClick?: () => void;
}

export interface INotificationTimer {
    start: () => void;
    pause: () => void;
    resume: () => void;
    stop: () => void;
    forceEnd: () => void;
    getTimeLeft: () => number;
}

export interface PopupWindowConfig {
    position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
    margin?: number;
    maxNotifications?: number;
    timeout?: number;
}

export type TimerCallback = () => void;