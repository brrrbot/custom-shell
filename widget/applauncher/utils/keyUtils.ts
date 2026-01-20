import { Gdk } from "ags/gtk4";

export function isNumberKey(keyval: number, number: number): boolean {
    const key = `KEY_${number}`;

    if (key in Gdk) return keyval === Gdk[key as keyof typeof Gdk];
    return false;
}

export function isEscapeKey(keyval: number): boolean {
    return keyval === Gdk.KEY_Escape;
}

export function isAltPressed(mod: number): boolean {
    return mod === Gdk.ModifierType.ALT_MASK;
}