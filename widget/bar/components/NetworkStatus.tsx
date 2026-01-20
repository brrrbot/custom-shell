import { useNetwork } from "../hooks/useNetwork";
import { StatusItem } from "./StatusItem";

export function NetworkStatus() {
    const network = useNetwork();

    return (
        <StatusItem
            icon={network.icon}
            label={network.label as string}
            tooltip={network.tooltip}
        />
    );
}