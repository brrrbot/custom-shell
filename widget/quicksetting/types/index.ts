import { Accessor } from "ags";
import AstalBluetooth from "gi://AstalBluetooth?version=0.1";
import AstalNetwork from "gi://AstalNetwork?version=0.1";

export type ProfileType = "power-saver" | "balanced" | "performance";

export type NavigationCallback = () => void;

export type PageName = "main" | "bluetooth" | "wifi" | "brightness" | "powerprofile";

export interface QSTileProps {
    icon: string | Accessor<string>;
    label: string;
    subLabel?: string | Accessor<string>;
    active?: Accessor<boolean>;
    onClick: () => void;
}

export interface PageProps {
    onBack: NavigationCallback;
}

export interface BluetoothDeviceItemProps {
    device: AstalBluetooth.Device;
    isPowered: boolean;
    togglePower: () => void;
}

export interface NetworkAccessPointItemProps {
    accessPoint: AstalNetwork.AccessPoint;
    onConnect: (ap: AstalNetwork.AccessPoint) => Promise<void>;
}

export interface VolumeControlItemProps {
    device: any;
    isMicrophone: boolean;
}

export interface QuickSettingButtonProps {
    windowName: string;
}

export interface ProfileMapEntry {
    value: number;
    label: string;
    icon: string;
}

export interface BluetoothState {
    isPowered: Accessor<boolean>;
    isConnected: Accessor<boolean>;
    devices: Accessor<AstalBluetooth.Device[]>;
    isScanning: Accessor<boolean>;
    sortedDevices: Accessor<AstalBluetooth.Device[]>;
    scanningClass: Accessor<string>;
    subLabel: Accessor<string>;
    togglePower: () => void;
    toggleDiscovery: () => void;
}

export interface NetworkState {
    isEnabled: Accessor<boolean>;
    activeConnection: Accessor<any>;
    ssid: Accessor<string | null>;
    accessPoints: Accessor<AstalNetwork.AccessPoint[]>;
    connectionStrength: Accessor<number>;
    isScanning: Accessor<boolean>;
    sortedAccessPoints: Accessor<AstalNetwork.AccessPoint[]>;
    scanningClass: Accessor<string>;
    subLabel: Accessor<string>;
    setEnabled: (enabled: boolean) => void;
    scan: () => void;
    connect: (ap: AstalNetwork.AccessPoint) => Promise<void>;
}

export interface BrightnessState {
    screenName: Accessor<string>;
    screen: Accessor<number>;
    kbd: Accessor<number>;
    kbdMax: Accessor<number>;
    kbdLabel: Accessor<string>;
    setScreen: (value: number) => void;
    setKbd: (value: number) => void;
}