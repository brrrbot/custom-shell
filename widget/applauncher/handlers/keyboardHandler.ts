import { Gtk } from "ags/gtk4";
import { SHORTCUT_KEYS } from "../config/constants";
import { KeyboardHandlerProps } from "../types";
import { isAltPressed, isEscapeKey, isNumberKey } from "../utils/keyUtils";

export function createKeyboardHandler({
  list,
  onClose,
  onLaunch,
}: KeyboardHandlerProps) {
  return function onKey(
    _e: Gtk.EventControllerKey,
    keyval: number,
    _keycode: number,
    mod: number
  ): void {
    if (isEscapeKey(keyval)) {
      onClose();
      return;
    }

    if (isAltPressed(mod)) {
      for (const i of SHORTCUT_KEYS) {
        if (isNumberKey(keyval, i)) {
          const apps = list();
          const targetApp = apps[i - 1];
          if (targetApp) {
            onLaunch(targetApp);
          }
          return;
        }
      }
    }
  };
}