import { Astal, Gdk, Gtk } from "ags/gtk4";
import app from "ags/gtk4/app";
import AstalApps from "gi://AstalApps?version=0.1";
import { useAppSearch } from "./hooks/useAppSearch";
import { SearchEntry } from "./components/searchEntry";
import { AppList } from "./components/appList";
import { createKeyboardHandler } from "./handlers/keyboardHandler";
import { createClickHandler } from "./handlers/clickHandler";
import { WINDOW_CONFIG, CONTENT_CONFIG } from "./config/constants";

export default function Applauncher(gdkmonitor: Gdk.Monitor) {
    let contentbox: Gtk.Box;
    let searchentry: Gtk.Entry;
    let win: Astal.Window;

    const { list, search } = useAppSearch();

    const launch = (app?: AstalApps.Application): void => {
        if (app) {
            win.hide();
            app.launch();
        }
    };

    const close = (): void => {
        win.visible = false;
    };

    const handleVisibilityChange = ({ visible }: { visible: boolean }): void => {
        if (visible) {
            searchentry.grab_focus();
        } else {
            searchentry.set_text("");
        }
    };

    const onKey = createKeyboardHandler({
        list: () => list.get() as AstalApps.Application[],
        onClose: close,
        onLaunch: launch,
    });

    const getClickHandler = () =>
        createClickHandler({
            contentbox,
            window: win,
            onClose: close,
        });

    return (
        <window
            $={(ref) => (win = ref)}
            name={WINDOW_CONFIG.name}
            class={WINDOW_CONFIG.class}
            gdkmonitor={gdkmonitor}
            exclusivity={Astal.Exclusivity.IGNORE}
            layer={Astal.Layer.OVERLAY}
            application={app}
            keymode={Astal.Keymode.ON_DEMAND}
            onNotifyVisible={handleVisibilityChange}
        >
            <Gtk.EventControllerKey onKeyPressed={onKey} />

            <Gtk.GestureClick
                onPressed={(e, n, x, y) => {
                    const onClick = getClickHandler();
                    return onClick(e, n, x, y);
                }}
            />

            <box
                $={(ref) => (contentbox = ref)}
                name={CONTENT_CONFIG.name}
                class={CONTENT_CONFIG.class}
                valign={Gtk.Align.CENTER}
                halign={Gtk.Align.CENTER}
                orientation={Gtk.Orientation.VERTICAL}
            >
                <SearchEntry
                    onSearch={search}
                    onRef={(ref) => (searchentry = ref)}
                />

                <AppList list={list} onLaunch={launch} />
            </box>
        </window>
    );
}