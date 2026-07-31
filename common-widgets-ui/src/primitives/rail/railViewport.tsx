import React from "react";
import { Box, BoxOwnProps } from "../box";
import { useRailContext } from "./rail-context";

interface RailViewportProps
  extends BoxOwnProps,
    React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const RailViewport = React.forwardRef<
  HTMLDivElement,
  RailViewportProps
>(({ children, style, ...rest }, ref) => {
  const { viewportRef } = useRailContext();

  const setRefs = (node: HTMLDivElement | null) => {
    viewportRef.current = node;

    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  return (
    <Box
      ref={setRefs}
      className="hui-scrollbar-hidden"
      style={{
        overflowX: "auto",
        overflowY: "hidden",

        scrollBehavior: "smooth",
        scrollSnapType: "x proximity",

        WebkitOverflowScrolling: "touch",

        scrollbarWidth: "none",
        msOverflowStyle: "none",

        ...style
      }}
      {...rest}
    >
      {children}
    </Box>
  );
});

RailViewport.displayName = "RailViewport";