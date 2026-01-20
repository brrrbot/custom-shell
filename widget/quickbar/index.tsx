import type { Gdk } from "./types";
import QuickBarWindow from "./components/QuickBarWindow";

export default function QuickBar(gdkmonitor: Gdk.Monitor) {
  return <QuickBarWindow gdkmonitor={gdkmonitor} />;
}