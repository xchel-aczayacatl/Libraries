import React from "react";
import { Box, BoxOwnProps } from "../box";

interface TableBodyProps extends BoxOwnProps{
  children: React.ReactNode;
}

export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  TableBodyProps
>(({ children, ...rest }, ref) => {
  return (
    <Box
      as="tbody"
      ref={ref}
      {...rest}
    >
      {children}
    </Box>
  );
});

TableBody.displayName = 'TableBody';