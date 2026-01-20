import { Astal, Gdk, Gtk } from "ags/gtk4";
import app from "ags/gtk4/app";
import { MainMenu } from "./components/pages/MainMenu";
import { BluetoothPage } from "./components/pages/BluetoothPage";
import { NetworkPage } from "./components/pages/NetworkPage";
import { BrightnessPage } from "./components/pages/BrightnessPage";
import { PowerProfilePage } from "./components/pages/PowerProfilePage";
import { getWindowNameForMonitor, getMonitorIdentifier } from "./utils/helpers";
import { UI_CONFIG, CSS_CLASSES, ANIMATION_CONFIG } from "./config/constants";
import { PageName } from "./types";

const monitorWindowMap = new Map<string, string>();

export function registerQuickSettingWindow(monitorName: string, windowName: string) {
    monitorWindowMap.set(monitorName, windowName);
}

export default function QuickSettingPanel(gdkmonitor: Gdk.Monitor) {
    const { TOP, RIGHT } = Astal.WindowAnchor;

    const monitorName = getMonitorIdentifier(gdkmonitor);
    const windowName = getWindowNameForMonitor(gdkmonitor);

    const stack = new Gtk.Stack({
        transitionType: Gtk.StackTransitionType.SLIDE_LEFT_RIGHT,
        transitionDuration: ANIMATION_CONFIG.PAGE_TRANSITION_DURATION,
    });

    const navigateTo = (childName: PageName) => {
        stack.set_visible_child_name(childName);
    };

    const pages = {
        main: (
            <box name="main">
                <MainMenu navigateTo={navigateTo} />
            </box>
        ),
        bluetooth: (
            <box name="bluetooth">
                <BluetoothPage onBack={() => navigateTo("main")} />
            </box>
        ),
        wifi: (
            <box name="wifi">
                <NetworkPage onBack={() => navigateTo("main")} />
            </box>
        ),
        brightness: (
            <box name="brightness">
                <BrightnessPage onBack={() => navigateTo("main")} />
            </box>
        ),
        powerprofile: (
            <box name="powerprofile">
                <PowerProfilePage onBack={() => navigateTo("main")} />
            </box>
        ),
    };

    stack.add_named(pages.main as Gtk.Widget, "main");
    stack.add_named(pages.bluetooth as Gtk.Widget, "bluetooth");
    stack.add_named(pages.wifi as Gtk.Widget, "wifi");
    stack.add_named(pages.brightness as Gtk.Widget, "brightness");
    stack.add_named(pages.powerprofile as Gtk.Widget, "powerprofile");

    registerQuickSettingWindow(monitorName, windowName);

    return (
        <window
            visible={false}
            name={windowName}
            class={CSS_CLASSES.WINDOW}
            gdkmonitor={gdkmonitor}
            application={app}
            exclusivity={Astal.Exclusivity.NORMAL}
            layer={Astal.Layer.OVERLAY}
            anchor={TOP | RIGHT}
            marginTop={UI_CONFIG.BAR_HEIGHT_OFFSET}
        >
            <box class={CSS_CLASSES.PANEL} widthRequest={UI_CONFIG.PANEL_WIDTH}>
                {stack}
            </box>
        </window>
    );
}

export function QuickSetting({ windowName }: { windowName: string }) {
    return (
        <button
            onClicked={() => {
                app.toggle_window(windowName);
            }}
        >
            <image iconName="open-menu-symbolic" />
        </button>
    );
}