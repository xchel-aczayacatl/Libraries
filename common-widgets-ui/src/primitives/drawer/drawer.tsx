import { DrawerContext } from "./drawer-context"

interface DrawerProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  container?: HTMLElement | null
  children: React.ReactNode;
}

export function Drawer({ open, onOpenChange, container, children }: DrawerProps) {
  return (
    <DrawerContext.Provider value={{ open, onOpenChange, container }}>
      {children}
    </DrawerContext.Provider>
  );
}