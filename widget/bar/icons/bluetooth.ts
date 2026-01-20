export function getBluetoothIcon(power: boolean, isConnected: boolean): string {
  if (!power) {
    return "custom-bluetooth-off-symbolic";
  }
  if (isConnected) {
    return "custom-bluetooth-connected-symbolic";
  }
  return "custom-bluetooth-on-symbolic";
}