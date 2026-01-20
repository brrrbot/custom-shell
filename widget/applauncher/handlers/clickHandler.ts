import { Gtk } from "ags/gtk4";
import Graphene from "gi://Graphene?version=1.0";
import { ClickHandlerProps } from "../types";

export function createClickHandler({
  contentbox,
  window,
  onClose,
}: ClickHandlerProps) {
  return function onClick(
    _e: Gtk.GestureClick,
    _n: number,
    x: number,
    y: number
  ): boolean | void {
    const [, rect] = contentbox.compute_bounds(window);
    const clickPosition = new Graphene.Point({ x, y });
    if (!rect.contains_point(clickPosition)) {
      onClose();
      return true;
    }
  };
}