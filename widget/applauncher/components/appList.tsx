import { Gtk } from "ags/gtk4";
import { Accessor, For } from "ags";
import { AppListProps } from "../types";
import { AppItem } from "./appItem";
import AstalApps from "gi://AstalApps?version=0.1";

/**
 * Application list container component
 * Renders a list of app items with a separator when results exist
 * 
 * @param props - Component props
 * @returns GTK Box with app items
 */
export function AppList({ list, onLaunch }: AppListProps) {
  return (
    <>
      {/* Show separator only when there are search results */}
      <Gtk.Separator visible={list((l: any) => l.length > 0)} />
      
      {/* Vertical list of app items */}
      <box orientation={Gtk.Orientation.VERTICAL} spacing={4}>
        <For each={list as any}>
          {(app: AstalApps.Application, index: Accessor) => (
            <AppItem app={app} index={index} onLaunch={onLaunch} />
          )}
        </For>
      </box>
    </>
  );
}