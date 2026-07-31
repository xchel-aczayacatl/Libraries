import React from "react";
import { useDrawer } from "./drawer-context";

type TriggerProps = {
  children: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
};

export function DrawerTrigger({ children }: TriggerProps) {
  const { onOpenChange } = useDrawer();

  return React.cloneElement(children, {
    onClick: (e: React.MouseEvent) => {
      children.props.onClick?.(e);
      onOpenChange?.(true);
    },
  });
}