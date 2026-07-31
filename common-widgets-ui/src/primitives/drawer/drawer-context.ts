import { createContext, useContext } from "react";

interface DrawerContextValue {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  container?: HTMLElement | null
}

export const DrawerContext = createContext<DrawerContextValue | null>(null);

export function useDrawer() {
  const ctx = useContext(DrawerContext);
  if (!ctx) {
    throw new Error("Drawer components must be used within <Drawer>");
  }
  return ctx;
}