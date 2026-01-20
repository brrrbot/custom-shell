import { Gtk, Astal } from "ags/gtk4";
import AstalApps from "gi://AstalApps?version=0.1";
import { Accessor } from "gnim";

export interface AppItemProps {
  app: AstalApps.Application;
  index: Accessor;
  onLaunch: (app: AstalApps.Application) => void;
}

export interface AppListProps {
  list: Accessor;
  onLaunch: (app: AstalApps.Application) => void;
}

export interface SearchEntryProps {
  onSearch: (text: string) => void;
  onRef: (ref: Gtk.Entry) => void;
}

export interface KeyboardHandlerProps {
  list: () => AstalApps.Application[];
  onClose: () => void;
  onLaunch: (app?: AstalApps.Application) => void;
}

export interface ClickHandlerProps {
  contentbox: Gtk.Box;
  window: Astal.Window;
  onClose: () => void;
}

export interface AppSearchResult {
  list: Accessor;
  search: (text: string) => void;
}