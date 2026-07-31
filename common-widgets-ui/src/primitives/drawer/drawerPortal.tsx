import { createPortal } from "react-dom";

type DrawerPortalProps = {
  children: React.ReactNode;
  container?: HTMLElement | null;
};

export function DrawerPortal({ children, container }: DrawerPortalProps) {
  if (typeof document === "undefined") return null;

  const target = container ?? document.body;

  return createPortal(children, target);
}