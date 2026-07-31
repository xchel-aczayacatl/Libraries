import React from "react";
import { createPortal } from "react-dom";
import { useDropdownContext } from "./dropdown-context";
import { Box } from "../box";

interface DropdownContentProps {
  children: React.ReactNode;
}

export const DropdownContent: React.FC<DropdownContentProps> = ({
  children
}) => {
  const { open, triggerRef, contentRef, container } = useDropdownContext();

  const [position, setPosition] = React.useState({
    top: 0,
    left: 0,
    width: 0,
  });

  const target = container ?? document.body;

  React.useEffect(() => {
    if (!open || !triggerRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();

    if (container) {
    const containerRect = container.getBoundingClientRect();

      setPosition({
        top: triggerRect.bottom - containerRect.top,
        left: triggerRect.left - containerRect.left,
        width: triggerRect.width,
      });
    } else {
      setPosition({
        top: triggerRect.bottom + window.scrollY,
        left: triggerRect.left + window.scrollX,
        width: triggerRect.width,
      });
    }
  }, [open, container]);

  if (!open) return null;

  return createPortal(
    <Box
      ref={contentRef}
      style={{
        position: "absolute",
        top: position.top,
        left: position.left,
        minWidth: position.width,
        maxWidth: position.width,
        maxHeight: 300,
        overflowY: "auto",
        background: "white",
        border: "1px solid #ddd",
        borderRadius: 8,
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        zIndex: 1000,
      }}
    >
      {children}
    </Box>,
    target
  );
};