import { Gtk } from "ags/gtk4";
import { ICONS } from "../config/constants";

export default function SystemButton() {
    return (
        <box orientation={Gtk.Orientation.HORIZONTAL} spacing={4}>
            <button
                iconName={ICONS.SLEEP}
                onClicked={() => {
                    // TODO: Implement system sleep
                    console.log("Sleep requested");
                }}
            />
            <button
                iconName={ICONS.LOCK}
                onClicked={() => {
                    // TODO: Implement screen lock
                    console.log("Lock requested");
                }}
            />
            <button
                iconName={ICONS.REBOOT}
                onClicked={() => {
                    // TODO: Implement system reboot
                    console.log("Reboot requested");
                }}
            />
            <button
                iconName={ICONS.SHUTDOWN}
                onClicked={() => {
                    // TODO: Implement system shutdown
                    console.log("Shutdown requested");
                }}
            />
        </box>
    );
}