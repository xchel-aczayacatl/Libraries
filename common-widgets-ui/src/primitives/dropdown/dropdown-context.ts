import { createContext, useContext } from "react";

export const DropdownContext =
  createContext<DropdownContextValue | null>(null);

export interface DropdownContextValue {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  triggerRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  container?: HTMLElement | null;
}

export const useDropdownContext = () => {
  const ctx = useContext(DropdownContext);
  if (!ctx) {
    throw new Error("Dropdown primitives must be used within <Dropdown>");
  }
  return ctx;
};