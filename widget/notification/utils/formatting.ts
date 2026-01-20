import GLib from "gi://GLib?version=2.0";
import { DATE_FORMATS } from "../config/constants";

/**
 * Format unix timestamp to human-readable time
 * @param timestamp - Unix timestamp in seconds
 * @param format - GLib date format string (default: "%H:%M")
 * @returns Formatted time string
 */
export function formatTime(timestamp: number, format: string = DATE_FORMATS.default): string | null {
  return GLib.DateTime.new_from_unix_local(timestamp).format(format);
}

/**
 * Format unix timestamp as human-readable date
 * @param timestamp - Unix timestamp in seconds
 * @returns Formatted date string (e.g., "Dec 29")
 */
export function formatDate(timestamp: number): string | null {
  return formatTime(timestamp, DATE_FORMATS.fullDate);
}

/**
 * Convert timestamp to relative time format (e.g., "5m ago", "Yesterday")
 * @param timestamp - Unix timestamp in seconds
 * @returns Relative time string or formatted date if older than a week
 */
export function getRelativeTime(timestamp: number): string | null {
  const now = GLib.DateTime.new_now_local();
  const notifTime = GLib.DateTime.new_from_unix_local(timestamp);
  const diff = now.difference(notifTime) / 1000000; // Convert to seconds

  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  
  const days = Math.floor(diff / 86400);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  
  return formatDate(timestamp);
}

/**
 * Truncate text with ellipsis if it exceeds max length
 * @param text - Text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text with ellipsis or original text
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + "...";
}

/**
 * Sanitize text for safe use in GTK markup labels
 * Escapes HTML/XML special characters
 * @param text - Text to sanitize
 * @returns Sanitized text safe for markup
 */
export function sanitizeMarkup(text: string): string {
  if (!text) return "";
  
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}