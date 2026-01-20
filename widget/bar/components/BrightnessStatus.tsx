import { useBrightness } from "../hooks/useBrightness";
import { StatusIcon } from "./StatusIcon";

export function BrightnessStatus() {
    const brightness = useBrightness();

    return <StatusIcon iconName={brightness.icon} />;
}