import type AstalHyprland from "gi://AstalHyprland?version=0.1";
import type AstalTray from "gi://AstalTray?version=0.1";
import type AstalApps from "gi://AstalApps?version=0.1";
import type Gdk from "gi://Gdk?version=4.0";
import type Gtk from "gi://Gtk?version=4.0";

export { AstalHyprland, AstalTray, AstalApps, Gdk, Gtk };

export interface TaskButtonProps {
  client: AstalHyprland.Client;
}

export interface TrayButtonProps {
  item: AstalTray.TrayItem;
}

export interface QuickBarWindowProps {
  gdkmonitor: Gdk.Monitor;
}