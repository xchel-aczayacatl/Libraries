import React from "react";
import { Box, BoxOwnProps } from "../box";
import { useTableContext } from "./table-context";

interface TableRowProps extends BoxOwnProps {
  children: React.ReactNode;
  showBottomBorder?: boolean;
  showTopBorder?: boolean;
}

export const TableRow = React.forwardRef<
  HTMLTableRowElement,
  TableRowProps
>(({ children, showBottomBorder, showTopBorder, ...rest }, ref) => {
  const { hoverable } = useTableContext();
  const bottomBorder = showBottomBorder ? showBottomBorder : false;
  const topBorder = showTopBorder ? showTopBorder : false;

  return (
    <Box
      as="tr"
      ref={ref}
      style={{
        transition: hoverable ? 'background-color 0.15s ease' : undefined,
        borderBottom: bottomBorder ? "1px solid var(--hui-tertiary-theme-color)" : undefined,
        borderTop: topBorder ? "1px solid var(--hui-tertiary-theme-color)" : undefined
      }}
      {...rest}
    >
      {children}
    </Box>
  );
});

TableRow.displayName = 'TableRow';