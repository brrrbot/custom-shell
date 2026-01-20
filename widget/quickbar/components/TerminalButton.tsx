import { executeCommand } from "../utils/helpers";
import { TERMINAL_COMMAND } from "../config/constants";

export default function TerminalButton() {
    const handleClick = () => {
        executeCommand(TERMINAL_COMMAND);
    };

    return (
        <button
            iconName="custom-console-symbolic"
            onClicked={handleClick}
            tooltipText="Terminal"
        />
    );
}