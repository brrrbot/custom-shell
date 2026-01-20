import { monitorFile, readFileAsync } from "ags/file";
import { exec, execAsync } from "ags/process";
import GObject from "gi://GObject?version=2.0";
import { register, getter, setter } from "ags/gobject";

const get = (args: string) => Number(exec(`brightnessctl ${args}`));
const screen = exec(`bash -c "ls -w1 /sys/class/backlight | head -1"`);
const kbd = exec(`bash -c "ls -w1 /sys/class/leds | grep kbd_backlight"`);

@register({ GTypeName: "Brightness" })
export default class Brightness extends GObject.Object {
    static instance: Brightness;

    static get_default() {
        if (!this.instance) this.instance = new Brightness();
        return this.instance;
    }

    // private state
    #kbdMax = kbd ? get(`--device=${kbd} max`) : 0;
    #kbd = kbd ? get(`--device=${kbd} get`) : 0;
    #screenMax = get("max");
    #screen = Math.round((get("get") / this.#screenMax) * 100);
    #screenName = screen;

    @getter(Number)
    get screen(): number {
        return this.#screen;
    }

    @setter(Number)
    set screen(percent: number) {
        if (percent < 0) percent = 0;
        if (percent > 100) percent = 100;

        const rounded = Math.round(percent);
        execAsync(`brightnessctl set ${rounded}% -q`).then(
            () => {
                this.#screen = rounded;
                this.notify("screen");
            }
        )
    }

    @getter(String)
    get screenName(): string {
        return this.#screenName;
    }

    @getter(Number)
    get kbd(): number {
        return this.#kbd;
    }

    @setter(Number)
    set kbd(value: number) {
        if (value < 0) value = 0;
        if (value > this.#kbdMax) value = this.#kbdMax;

        const rounded = Math.round(value);
        execAsync(`brightnessctl -d ${kbd} s ${rounded} -q`).then(() => {
            this.#kbd = rounded;
            this.notify("kbd");
        });
    }

    @getter(Number)
    get kbdMax(): number {
        return this.#kbdMax;
    }

    constructor() {
        super();

        const screenPath = `/sys/class/backlight/${screen}/brightness`;
        const kbdPath = `/sys/class/leds/${kbd}/brightness`;

        monitorFile(screenPath, async (f) => {
            const v = await readFileAsync(f);
            this.#screen = Math.round((Number(v) / this.#screenMax) * 100);
            this.notify("screen");
        });

        monitorFile(kbdPath, async (f) => {
            const v = await readFileAsync(f);
            this.#kbd = Math.round(Number(v));
            this.notify("kbd");
        });
    }
}