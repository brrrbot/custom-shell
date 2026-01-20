import { SEARCH_ENTRY_CONFIG, SEARCH_PLACEHOLDER } from "../config/constants";
import { SearchEntryProps } from "../types";

/**
 * Search entry component for the application launcher
 * Provides a text input with placeholder and text change notifications
 * 
 * @param props - Component props
 * @returns GTK Entry widget
 */
export function SearchEntry({ onSearch, onRef }: SearchEntryProps) {
  return (
    <entry
      $={onRef}
      class={SEARCH_ENTRY_CONFIG.class}
      onNotifyText={({ text }) => onSearch(text)}
      placeholderText={SEARCH_PLACEHOLDER}
    />
  );
}