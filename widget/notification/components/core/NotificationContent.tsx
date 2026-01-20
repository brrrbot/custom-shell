import Gtk from "gi://Gtk?version=4.0";
import Pango from "gi://Pango?version=1.0";
import Gio from "gi://Gio?version=2.0";
import Adw from "gi://Adw?version=1";
import { NotificationContentProps } from "../../types";
import { CSS_CLASSES, UI_CONFIG } from "../../config/constants";
import { isIcon, fileExists } from "../../utils/validation";

export function NotificationContent({ n }: NotificationContentProps) {
    const hasImage = n.image && (fileExists(n.image) || isIcon(n.image));

    return (
        <box class={CSS_CLASSES.content} spacing={UI_CONFIG.spacing}>
            {/* Display image from file path */}
            {n.image && fileExists(n.image) && (
                <Adw.Clamp
                    valign={Gtk.Align.START}
                    maximumSize={UI_CONFIG.imageSize}
                    widthRequest={UI_CONFIG.imageSize}
                    heightRequest={UI_CONFIG.imageSize}
                >
                    <Adw.Clamp
                        orientation={Gtk.Orientation.VERTICAL}
                        maximumSize={UI_CONFIG.imageSize}
                    >
                        <Gtk.Picture
                            contentFit={Gtk.ContentFit.COVER}
                            file={Gio.file_new_for_path(n.image)}
                        />
                    </Adw.Clamp>
                </Adw.Clamp>
            )}

            {/* Display image from icon name */}
            {n.image && isIcon(n.image) && (
                <box class={CSS_CLASSES.imageBox} valign={Gtk.Align.START}>
                    <image
                        iconName={n.image}
                        iconSize={Gtk.IconSize.LARGE}
                        halign={Gtk.Align.CENTER}
                        valign={Gtk.Align.CENTER}
                    />
                </box>
            )}

            {/* Text content */}
            <box
                hexpand
                orientation={Gtk.Orientation.VERTICAL}
                spacing={4}
            >
                {/* Summary text */}
                {n.summary && (
                    <label
                        class={CSS_CLASSES.summary}
                        halign={Gtk.Align.START}
                        ellipsize={Pango.EllipsizeMode.END}
                        maxWidthChars={UI_CONFIG.maxBodyChars}
                        label={n.summary}
                    />
                )}

                {/* Body text */}
                {n.body && (
                    <label
                        class={CSS_CLASSES.body}
                        maxWidthChars={UI_CONFIG.maxBodyChars}
                        wrap={true}
                        halign={Gtk.Align.START}
                        useMarkup={true}
                        wrapMode={Pango.WrapMode.WORD_CHAR}
                        justify={Gtk.Justification.LEFT}
                        label={n.body}
                    />
                )}
            </box>
        </box>
    );
}