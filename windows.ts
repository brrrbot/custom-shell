import app from "ags/gtk4/app";

import Bar from "./widget/bar/index";
import QuickSettingPanel from "./widget/quicksetting/index";
import DesktopClock from "./widget/clock/clock";
import Applauncher from "./widget/applauncher/index";
import SystemMonitor from "./widget/systemmonitor/SystemMonitor";
import Quickbar from "./widget/quickbar/index";
import { PopupWindow } from "./widget/notification";
import { MediaPlayerWindow } from "./widget/mediaplayer";

export function setupWindows() {
    const monitors = app.get_monitors();

    monitors.forEach((monitor, index) => {
        SystemMonitor(monitor);
        DesktopClock(monitor);
        Bar(monitor);

        QuickSettingPanel(monitor);
        Applauncher(monitor);

        Quickbar(monitor);
        MediaPlayerWindow(monitor);

        if (index === 0) {
            PopupWindow({
                position: "bottom-right",
                margin: 16,
                maxNotifications: 5,
                timeout: 5000,
            });
        }
    });
}