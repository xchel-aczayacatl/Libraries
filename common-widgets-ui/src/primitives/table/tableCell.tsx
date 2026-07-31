import React from "react";
import { Box, BoxOwnProps } from "../box";
import { useTableContext } from "./table-context";

interface TableCellProps extends BoxOwnProps {
  columnId: string;
  align?: "left" | "center" | "right";
  children: React.ReactNode;
}

export const TableCell = React.forwardRef<
  HTMLTableCellElement,
  TableCellProps
>(({ columnId, align = "left", children, ...rest }, ref) => {
  const { compact, stickyOffsets, stickyColumnSet } = useTableContext();

  const padding = compact ? "8px 12px" : "12px 16px";

  const isSticky = stickyColumnSet?.has(columnId);
  const left = stickyOffsets?.[columnId];

  const stickyStyles = isSticky
    ? {
        position: "sticky" as const,
        left,
        zIndex: 5,
      }
    : {};

  return (
    <Box
      as="td"
      data-sticky={isSticky ? "true" : undefined}
      ref={ref}
      align={align}
      style={{
        verticalAlign: "middle",
        ...stickyStyles,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
});

TableCell.displayName = "TableCell";