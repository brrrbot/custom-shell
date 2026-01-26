import { createBinding } from "gnim";
import Brightness from "../../services/Brightness";
import { MaybeAccessor } from "../types";
import { getBrightnessIcon } from "../icons/brightness";

export interface BrightnessState {
    icon: MaybeAccessor<string>;
}

export function useBrightness(): BrightnessState {
    const brightness = Brightness.get_default();
    const screen = createBinding(brightness, "screen");

    return {
        icon: screen(s => getBrightnessIcon(s))
    };
}