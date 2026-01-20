import app from "ags/gtk4/app";
import style from "./scss/style.scss";
import { setupWindows } from "./windows";

app.start({
  css: style,
  icons: `${SRC}/icons`,
  main() {
    setupWindows();
  },
});