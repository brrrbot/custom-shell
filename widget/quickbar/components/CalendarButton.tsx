import Gtk from "gi://Gtk?version=4.0";

export default function CalendarButton() {
    return (
        <menubutton
            iconName="custom-calendar-symbolic"
            tooltipText="Calendar"
            direction={Gtk.ArrowType.UP}
        >
            <popover>
                <Gtk.Calendar />
            </popover>
        </menubutton>
    );
}