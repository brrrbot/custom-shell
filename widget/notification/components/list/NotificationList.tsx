import Gtk from "gi://Gtk?version=4.0";
import { NotificationListProps } from "../../types";
import { CSS_CLASSES, UI_CONFIG } from "../../config/constants";
import { ListHeader } from "./ListHeader";
import { EmptyState } from "./EmptyState";
import { ScrollableList } from "./ScrollableList";

export function NotificationList({
    showHeader = true,
    showArrow = false,
    width = UI_CONFIG.widthRequest,
    onBackClick,
}: NotificationListProps = {}) {
    return (
        <box
            spacing={UI_CONFIG.spacing}
            orientation={Gtk.Orientation.VERTICAL}
            widthRequest={width}
            class={CSS_CLASSES.module}
        >
            {showHeader && (
                <ListHeader
                    showArrow={showArrow}
                    onBackClick={onBackClick}
                />
            )}
            <EmptyState />
            <ScrollableList />
        </box>
    );
}