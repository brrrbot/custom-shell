import { StatusDividerProps } from "../types";

export function StatusDivider({ label = "|" }: StatusDividerProps) {
    return <label label={label} />;
}