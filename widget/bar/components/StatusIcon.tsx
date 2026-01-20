import { StatusIconProps } from "../types";

export function StatusIcon({
    iconName,
    className = "icon",
    tooltip
}: StatusIconProps) {
    const props: any = {
        class: className,
        iconName: iconName
    };

    if (tooltip) {
        props.tooltipText = tooltip;
    }

    return <image {...props} />;
}