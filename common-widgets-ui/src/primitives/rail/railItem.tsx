import React from "react";
import { Box, BoxOwnProps } from "../box";

interface RailItemProps
  extends BoxOwnProps,
    React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const RailItem = React.forwardRef<
  HTMLDivElement,
  RailItemProps
>(({ children, style, ...rest }, ref) => {
  return (
    <Box
      ref={ref}
      style={{
        flex: "0 0 auto",
        scrollSnapAlign: "start",
        ...style
      }}
      {...rest}
    >
      {children}
    </Box>
  );
});

RailItem.displayName = "RailItem";