import { createContext, useContext } from "react";

export const RailContext = createContext<RailContextValue | null>(null);

export interface RailContextValue {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  trackRef: React.RefObject<HTMLDivElement | null>;

  scrollNext: () => void;
  scrollPrevious: () => void;
}

export const useRailContext = () => {
  const ctx = useContext(RailContext);
  if (!ctx) {
    throw new Error("Rail primitives must be used within <Rail>");
  }
  return ctx;
};