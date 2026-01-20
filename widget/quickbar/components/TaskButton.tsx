import Pango from "gi://Pango?version=1.0";
import { useClientWorkspace, useClientTitle } from "../hooks/useClient";
import { findAppByClass, getClientClass } from "../utils/helpers";
import { TASKBAR_CONFIG } from "../config/constants";
import type { TaskButtonProps } from "../types";

export default function TaskButton({ client }: TaskButtonProps) {
    const appClass = getClientClass(client);
    const app = findAppByClass(appClass);

    const handleClick = () => client.focus();

    const workspace = useClientWorkspace(client);
    const title = useClientTitle(client);

    return (
        <button
            onClicked={handleClick}
            css={workspace((w) => {
                const isActive = w.id === client.get_workspace().id;
                return isActive
                    ? "min-width: 42px; background: alpha(currentColor, 0.1);"
                    : "min-width: 42px;";
            })}
        >
            <box spacing={TASKBAR_CONFIG.buttonSpacing}>
                <image
                    iconName={app?.iconName || "application-x-executable"}
                    pixelSize={TASKBAR_CONFIG.iconSize}
                />
                <label
                    label={title}
                    maxWidthChars={TASKBAR_CONFIG.maxTitleChars}
                    ellipsize={Pango.EllipsizeMode.END}
                />
            </box>
        </button>
    );
}