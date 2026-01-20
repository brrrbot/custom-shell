import { Accessor } from "ags";

export type MaybeAccessor<T> = T | Accessor<T>;

export interface VolumeIconConfig {
    volume: number;
    isMuted: boolean;
}

export interface NetworkIconConfig {
    isConnected: boolean;
    strength: number;
}

export interface StatusIconProps {
    iconName: MaybeAccessor<string>;
    className?: string;
    tooltip?: MaybeAccessor<string>;
}

export interface StatusItemProps {
    icon: MaybeAccessor<string>;
    label?: string;
    spacing?: number;
    tooltip?: MaybeAccessor<string>;
}

export interface StatusDividerProps {
    label?: string;
}

export interface StatusBarProps {
    quickSettingWindowName: string;
}