import Gtk from "gi://Gtk?version=4.0";
import Gio from "gi://Gio?version=2.0";
import AstalNotifd from "gi://AstalNotifd?version=0.1";
import { Gdk } from "ags/gtk4";
import { URGENCY_CLASSES } from "../config/constants";

/**
 * Check if a string is a valid icon name in the current GTK icon theme
 * @param name - Icon name to check
 * @returns True if icon exists in theme, false otherwise
 */
export function isIcon(name: string): boolean {
  if (!name) return false;
  
  try {
    const display = Gdk.Display.get_default();
    if (!display) return false;
    
    const theme = Gtk.IconTheme.get_for_display(display);
    return theme.has_icon(name);
  } catch {
    return false;
  }
}

/**
 * Check if a file path exists on the filesystem
 * @param path - File path to check
 * @returns True if file exists, false otherwise
 */
export function fileExists(path: string): boolean {
  if (!path) return false;
  
  try {
    return Gio.File.new_for_path(path).query_exists(null);
  } catch {
    return false;
  }
}

/**
 * Get CSS class name for notification urgency level
 * Maps AstalNotifd urgency enum to CSS class names
 * @param notif - Notification object
 * @returns CSS class name ("low", "normal", or "critical")
 */
export function getUrgencyLevel(notif: AstalNotifd.Notification): string {
  const { LOW, NORMAL, CRITICAL } = AstalNotifd.Urgency;

  switch(notif.urgency) {
    case LOW:
      return URGENCY_CLASSES.low;
    case NORMAL:
      return URGENCY_CLASSES.normal;
    case CRITICAL:
      return URGENCY_CLASSES.critical;
    default:
      return URGENCY_CLASSES.normal;
  }
}