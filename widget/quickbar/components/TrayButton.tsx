import { initializeTrayButton, useTrayIcon } from "../hooks/useTrayItem";
import type { TrayButtonProps } from "../types";

export default function TrayButton({ item }: TrayButtonProps) {
    return (
        <menubutton
            $={(self) => initializeTrayButton(self, item)}
        >
            <image gicon={useTrayIcon(item)} />
        </menubutton>
    );
}