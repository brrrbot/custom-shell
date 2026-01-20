/**
 * Brightness state management hook
 * Provides reactive brightness state and control functions with debouncing
 */

import { createBinding, createComputed } from "ags";
import { brightness } from "../utils/instances";
import { getKeyboardBrightnessLabel } from "../utils/formatters";
import { ANIMATION_CONFIG } from "../config/constants";
import { BrightnessState } from "../types";

export function useBrightnessState(): BrightnessState {
    const screenName = createBinding(brightness, "screenName");
    const screen = createBinding(brightness, "screen");
    const kbd = createBinding(brightness, "kbd");
    const kbdMax = createBinding(brightness, "kbdMax");

    const kbdLabel = createComputed(
        [kbd, kbdMax],
        (kbdValue, maxValue) => getKeyboardBrightnessLabel(kbdValue, maxValue)
    );

    let screenTimeout: any = null;
    let kbdTimeout: any = null;

    const setScreen = (value: number) => {
        if (screenTimeout) clearTimeout(screenTimeout);
        screenTimeout = setTimeout(() => {
            brightness.screen = Math.round(value);
        }, ANIMATION_CONFIG.SLIDER_DEBOUNCE_MS);
    };

    const setKbd = (value: number) => {
        if (kbdTimeout) clearTimeout(kbdTimeout);
        kbdTimeout = setTimeout(() => {
            brightness.kbd = Math.round(value);
        }, ANIMATION_CONFIG.SLIDER_DEBOUNCE_MS);
    };

    return {
        screenName,
        screen,
        kbd,
        kbdMax,
        kbdLabel,
        setScreen,
        setKbd,
    };
}