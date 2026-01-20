import AstalApps from "gi://AstalApps?version=0.1";
import AstalHyprland from "gi://AstalHyprland?version=0.1";
import AstalTray from "gi://AstalTray?version=0.1";

export const appsInstance = new AstalApps.Apps();
export const hyprlandInstance = AstalHyprland.get_default();
export const trayInstance = AstalTray.get_default();