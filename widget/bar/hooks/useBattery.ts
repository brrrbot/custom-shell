import AstalBattery from "gi://AstalBattery?version=0.1";
import { createBinding, createComputed } from "ags";
import { getBatteryIcon } from "../icons/battery";
import { MaybeAccessor } from "../types";

export interface BatteryState {
    icon: MaybeAccessor<string>;
    label: MaybeAccessor<string>;
    tooltip: MaybeAccessor<string>;
    hasBattery: boolean;
}

export function useBattery(): BatteryState {
    const battery = AstalBattery.get_default();

    if (!battery) {
        return {
            icon: "power-plug-symbolic",
            label: "N/A",
            tooltip: "No battery detected",
            hasBattery: false,
        };
    }

    const batteryState = createComputed([
        createBinding(battery, "percentage"),
        createBinding(battery, "charging"),
    ]);

    return {
        icon: batteryState(([percentage, charging]) =>
            getBatteryIcon(percentage * 100, charging)
        ),
        label: batteryState(([percentage]) =>
            `${Math.round(percentage * 100)}%`
        ),
        tooltip: batteryState(([percentage, charging]) =>
            charging
                ? `Charging: ${Math.round(percentage * 100)}%`
                : `Battery: ${Math.round(percentage * 100)}%`
        ),
        hasBattery: true,
    };
}