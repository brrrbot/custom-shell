import { Astal, Gtk } from "ags/gtk4";
import app from "ags/gtk4/app";
import { WINDOW_CONFIG, WINDOW_NAMES } from "../config/constants";
import type { QuickBarWindowProps } from "../types";
import AppLauncher from "./AppLauncher";
import CalendarButton from "./CalendarButton";
import TerminalButton from "./TerminalButton";
import TrayBarButton from "./TrayBarButton";
import TaskBar from "./TaskBar";

/**
 * Main QuickBar window with launcher buttons, taskbar, and system tray
 */
export default function QuickBarWindow({ gdkmonitor }: QuickBarWindowProps) {
    const { LEFT, BOTTOM, RIGHT } = Astal.WindowAnchor;

    return (
        <window
            class="quick-bar"
            name={WINDOW_NAMES.quickBar}
            application={app}
            exclusivity={Astal.Exclusivity.EXCLUSIVE}
            anchor={LEFT | BOTTOM | RIGHT}
            gdkmonitor={gdkmonitor}
            visible
            marginBottom={WINDOW_CONFIG.marginBottom}
        >
            <box class="centerbox" orientation={Gtk.Orientation.HORIZONTAL} spacing={12}>
                {/* Left section: Quick access buttons */}
                <box
                    class="quick-buttons"
                    orientation={Gtk.Orientation.HORIZONTAL}
                    spacing={WINDOW_CONFIG.itemSpacing}
                >
                    <AppLauncher />
                    <CalendarButton />
                    <TerminalButton />
                </box>

                {/* Divider */}
                <box
                    css="min-width: 2px; background-color: currentColor; opacity: 0.2;"
                />

                {/* Tray bar toggle button */}
                <TrayBarButton />

                {/* Spacer to push taskbar to the right */}
                <box hexpand />

                {/* Middle section: Taskbar */}
                {/* <box
                    class="taskbar-container"
                    orientation={Gtk.Orientation.HORIZONTAL}
                >
                    <TaskBar />
                </box> */}
            </box>
        </window>
    );
}