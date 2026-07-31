import React from "react";
import { DropdownContext } from "./dropdown-context";

interface DropdownProps {
  children: React.ReactNode;
  defaultOpen?: boolean;
  container?: HTMLElement | null;
}

export const Dropdown: React.FC<DropdownProps> = ({
  children,
  defaultOpen = false,
  container
}) => {
  const [open, setOpen] = React.useState(defaultOpen);

  const triggerRef = React.useRef<HTMLElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        contentRef.current &&
        !contentRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const value = React.useMemo(
    () => ({
      open,
      setOpen,
      triggerRef,
      contentRef,
      container
    }),
    [open]
  );

  return (
    <DropdownContext.Provider value={value}>
      {children}
    </DropdownContext.Provider>
  );
};