import React from "react";
import { useDropdownContext } from "./dropdown-context";

interface DropdownTriggerProps {
  children: React.ReactElement;
  asChild?: boolean;
}

export const DropdownTrigger = React.forwardRef<
  HTMLElement,
  DropdownTriggerProps
>(({ children, asChild = false }, ref) => {
  const { setOpen, triggerRef } = useDropdownContext();

  const handleClick = () => {
    setOpen(prev => !prev);
  };

  const setRefs = (node: HTMLElement | null) => {
    if (!node) return;

    triggerRef.current = node;

    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  if (asChild) {
    const child =
      children as React.ReactElement<any>;

    return React.cloneElement(child, {
      ref: setRefs,

      onClick: (e: React.MouseEvent) => {
        child.props.onClick?.(e);

        handleClick();
      }
    });
  }

  return (
    <div
      ref={setRefs as React.Ref<HTMLDivElement>}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      {children}
    </div>
  );
});