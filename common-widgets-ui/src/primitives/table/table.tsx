import { Box, BoxOwnProps } from "../box";
import React from "react";
import { TableContextValue, TableContext } from "./table-context";

type StickyColumn = {
  columnId: string;
  width: number;
};

interface TableProps extends TableContextValue, BoxOwnProps {
  minWidth?: string;
  children: React.ReactNode;
  stickyColumns?: StickyColumn[];
}

export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  (
    {
      striped,
      hoverable,
      compact,
      sortState,
      onSortChange,
      stickyColumns,
      children,
      ...rest
    },
    ref
  ) => {

    const stickyOffsets = React.useMemo(() => {
      if (!stickyColumns) return {};

      let currentLeft = 0;
      const map: Record<string, number> = {};

      for (const col of stickyColumns) {
        map[col.columnId] = currentLeft;
        currentLeft += col.width;
      }

      return map;
    }, [stickyColumns]);

    const stickyColumnSet = React.useMemo(
      () => new Set(stickyColumns?.map(c => c.columnId)),
      [stickyColumns]
    );

    const contextValue = React.useMemo(
      () => ({
        striped,
        hoverable,
        compact,
        sortState,
        onSortChange,
        stickyOffsets,
        stickyColumnSet,
      }),
      [
        striped,
        hoverable,
        compact,
        sortState,
        onSortChange,
        stickyOffsets,
        stickyColumnSet,
      ]
    );

    return (
      <TableContext.Provider value={contextValue}>
        <Box
          as="table"
          ref={ref}
          width="100%"
          className={striped ? "table-striped" : "table-unstriped"}
          style={{
            minWidth: rest.minWidth || undefined,
            borderCollapse: "separate",
            borderSpacing: 0,
            tableLayout: "fixed",
          }}
          {...rest}
        >
          {children}
        </Box>
      </TableContext.Provider>
    );
  }
);