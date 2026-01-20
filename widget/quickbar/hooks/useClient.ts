import { createBinding } from "ags";
import { hyprlandInstance } from "../utils/instances";

export function useClients() {
  return createBinding(hyprlandInstance, "clients");
}

export function useClientWorkspace(client: any) {
  return createBinding(client, "workspace");
}

export function useClientTitle(client: any) {
  return createBinding(client, "title");
}