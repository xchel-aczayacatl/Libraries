import React from "react";
import { Box, BoxOwnProps } from "../box";
import { useRailContext } from "./rail-context";

interface RailTrackProps
  extends BoxOwnProps,
    React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const RailTrack = React.forwardRef<
  HTMLDivElement,
  RailTrackProps
>(({ children, style, ...rest }, ref) => {
  const { trackRef } = useRailContext();

  const setRefs = (node: HTMLDivElement | null) => {
    trackRef.current = node;

    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  return (
    <Box
      ref={setRefs}
      display="flex"
      style={{
        width: "max-content",
        ...style
      }}
      {...rest}
    >
      {children}
    </Box>
  );
});

RailTrack.displayName = "RailTrack";