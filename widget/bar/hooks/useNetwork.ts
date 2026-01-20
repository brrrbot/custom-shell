import AstalNetwork from "gi://AstalNetwork?version=0.1";
import { MaybeAccessor } from "../types";
import { createBinding } from "gnim";
import { getNetworkIcon } from "../icons/network";

export interface NetworkState {
    icon: MaybeAccessor<string>;
    label: MaybeAccessor<string>;
    tooltip: MaybeAccessor<string>;
}

export function useNetwork(): NetworkState {
    const network = AstalNetwork.get_default();
    const wifi = createBinding(network, "wifi");

    return {
        icon: wifi(w => getNetworkIcon({
            isConnected: w.activeConnection !== null,
            strength: w.strength * 100
        })),
        label: wifi(w => w.ssid || "No Network"),
        tooltip: wifi(w =>
            w.activeConnection
                ? `Connected to ${w.ssid} (${Math.round(w.strength * 100)}%)`
                : "No WiFi connection"
        ),
    };
}