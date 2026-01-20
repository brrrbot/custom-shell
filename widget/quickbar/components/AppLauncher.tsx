import app from "ags/gtk4/app";
import { WINDOW_NAMES } from "../config/constants";

export default function AppLauncher() {
    const handleClick = () => {
        app.toggle_window(WINDOW_NAMES.launcher);
    }

    return (
        <button
            iconName={"app-launcher-symbolic"}
            onClicked={handleClick}
            tooltipText={"App Launcher"}
        />
    )
}