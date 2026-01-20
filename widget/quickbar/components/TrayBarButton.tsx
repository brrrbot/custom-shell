import TrayBar from "./TrayBar";
import Gtk from "gi://Gtk?version=4.0";

export default function TrayBarButton() {
    return (
        <menubutton
            iconName="emblem-system-symbolic"
            tooltipText="System Tray"
            direction={Gtk.ArrowType.UP}
        >
            <popover>
                <box css="padding: 8px;" class={"centerbox"}>
                    <TrayBar />
                </box>
            </popover>
        </menubutton>
    );
}