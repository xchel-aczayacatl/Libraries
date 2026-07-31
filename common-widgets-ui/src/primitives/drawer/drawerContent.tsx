import React from "react";
import { Box } from "../box";
import { useDrawer } from "./drawer-context";
import { DrawerPortal } from "./drawerPortal";

interface DrawerContentProps {
  side?: "left" | "right" | "top" | "bottom";
  width?: string;
  children: React.ReactNode;
}

export function DrawerContent({
  side = "right",
  width = "320px",
  children
}: DrawerContentProps) {
  const { open, onOpenChange, container } = useDrawer();

  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onOpenChange?.(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open, onOpenChange]);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onOpenChange?.(false);
    }

    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const isHorizontal = side === "left" || side === "right";

  const translateMap = {
    right: "translateX(0)",
    left: "translateX(0)",
    top: "translateY(0)",
    bottom: "translateY(0)",
  };

  const initialTransform = {
    right: "translateX(100%)",
    left: "translateX(-100%)",
    top: "translateY(-100%)",
    bottom: "translateY(100%)",
  };

  return (
    <DrawerPortal container={container}>
      {/* Overlay */}
      <Box
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.3)",
          zIndex: 999,
        }}
      />

      {/* Drawer */}
      <Box
        height={side === "right" || side === "left" ? "100%" : width}
        width={side === "right" || side === "left" ? width : "100%"}
        ref={ref}
        style={{
          position: "fixed",
          zIndex: 1000,
          background: "white",
          transition: "transform 0.3s ease",

          ...(side === "right" && {
            top: 0,
            right: 0
          }),

          ...(side === "left" && {
            top: 0,
            left: 0
          }),

          ...(side === "top" && {
            top: 0,
            left: 0
          }),

          ...(side === "bottom" && {
            bottom: 0,
            left: 0
          }),

          transform: open
            ? translateMap[side]
            : initialTransform[side],
        }}
      >
        {children}
      </Box>
    </DrawerPortal>
  );
}