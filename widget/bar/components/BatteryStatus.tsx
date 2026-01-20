import { useBattery } from "../hooks/useBattery";
import { StatusItem } from "./StatusItem";

export function BatteryStatus() {
    const battery = useBattery();

    return (
        <StatusItem
            icon={battery.icon}
            label={battery.label as string}
            tooltip={battery.tooltip}
        />
    );
}