import AstalBluetooth from "gi://AstalBluetooth?version=0.1";
import AstalNetwork from "gi://AstalNetwork?version=0.1";
import AstalPowerProfiles from "gi://AstalPowerProfiles?version=0.1";
import AstalWp from "gi://AstalWp?version=0.1";
import Brightness from "../../services/Brightness";

export const bluetooth = AstalBluetooth.get_default();
export const network = AstalNetwork.get_default();
export const wifi = network.wifi;
export const powerProfiles = AstalPowerProfiles.get_default();
export const audio = AstalWp.get_default().audio;
export const brightness = Brightness.get_default();