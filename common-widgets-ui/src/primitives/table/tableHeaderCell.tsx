import React from "react";
import { useTableContext } from "./table-context";
import { Box, BoxOwnProps } from "../box";
import { Text } from "../text";

interface TableHeaderCellProps extends BoxOwnProps {
  columnId: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  children: React.ReactNode;
}

export const TableHeaderCell = React.forwardRef<
  HTMLTableCellElement,
  TableHeaderCellProps
>(
  (
    {
      columnId,
      sortable = false,
      align = "left",
      children,
      ...rest
    },
    ref
  ) => {
    const {
      sortState,
      onSortChange,
      compact,
      stickyOffsets,
      stickyColumnSet,
    } = useTableContext();

    const isActive = sortState?.columnId === columnId;
    const direction = isActive ? sortState?.direction : undefined;

    const handleClick = () => {
      if (!sortable) return;
      onSortChange?.(columnId);
    };

    const padding = compact ? "8px 12px" : "12px 16px";

    const isSticky = stickyColumnSet?.has(columnId);
    const left = stickyOffsets?.[columnId];

    const stickyStyles = isSticky
      ? {
          position: "sticky" as const,
          left,
          zIndex: 10,
          background: "var(--hui-alternative-theme-color)",
        }
      : {};

    return (
      <Box
        as="th"
        ref={ref}
        onClick={sortable ? handleClick : undefined}
        style={{
          textAlign: align,
          padding,
          cursor: sortable ? "pointer" : "default",
          userSelect: "none",
          whiteSpace: "nowrap",
          ...stickyStyles,
        }}
        {...rest}
      >
        <Box
          display="flex"
          align="center"
          justify={
            align === "right"
              ? "flex-end"
              : align === "center"
              ? "center"
              : "flex-start"
          }
          gap="4px"
        >
          {children}

          {sortable && (
            <Box as="span" aria-hidden>
              <Text variant="caption" color="secondary-text-color">{isActive
                ? direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}</Text>
            </Box>
          )}
        </Box>
      </Box>
    );
  }
);

TableHeaderCell.displayName = "TableHeaderCell";