import React from "react";
import { Box, BoxOwnProps } from "../box";

interface TableHeaderProps extends BoxOwnProps {
  children: React.ReactNode;
}

export const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  TableHeaderProps
>(({ children, ...rest }, ref) => {
  return (
    <Box
      as="thead"
      ref={ref}
      {...rest}
    >
      {children}
    </Box>
  );
});

TableHeader.displayName = 'TableHeader';