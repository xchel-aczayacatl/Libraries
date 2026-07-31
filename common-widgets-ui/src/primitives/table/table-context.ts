import { createContext, useContext } from "react";

export type SortDirection = "asc" | "desc";

export interface SortState {
  columnId: string;
  direction: SortDirection;
}

export type StickyOffsets = Record<string, number>;

export interface TableContextValue {
  striped?: boolean;
  hoverable?: boolean;
  compact?: boolean;

  sortState?: SortState | null;
  onSortChange?: (columnId: string) => void;

  stickyOffsets?: StickyOffsets;
  stickyColumnSet?: Set<string>;
}

export const TableContext = createContext<TableContextValue | null>(null);

export function useTableContext() {
  const context = useContext(TableContext);

  if (!context) {
    throw new Error("Table primitives must be used within <Table>");
  }

  return context;
}