import React, { createContext, useContext } from "react";
import { Box } from "../box";

interface SegmentedContextValue {
  value: string;
  onChange?: (value: string) => void;
  itemRefs: Record<string, HTMLButtonElement | null>;
  registerItem: (value: string, el: HTMLButtonElement | null) => void;
}

const SegmentedContext = createContext<SegmentedContextValue | null>(null);

export function useSegmented() {
  const ctx = useContext(SegmentedContext);
  if (!ctx) {
    throw new Error("Segmented components must be used within SegmentedControl");
  }
  return ctx;
}

interface SegmentedControlProps {
  value: string;
  flex?: number;
  onChange?: (value: string) => void;
  children: React.ReactNode;
}

export function SegmentedControl({
  value,
  flex,
  onChange,
  children
}: SegmentedControlProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const itemRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const registerItem = React.useCallback((key: string, el: HTMLButtonElement | null) => {
    itemRefs.current[key] = el;
  }, []);

  const [indicatorStyle, setIndicatorStyle] = React.useState({
    width: 0,
    left: 0,
  });

  const calculateIndicator = React.useCallback(() => {
    const el = itemRefs.current[value];
    const container = containerRef.current;

    if (!el || !container) return;

    const elRect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    const width = elRect.width * 0.15;
    const center = elRect.left - containerRect.left + elRect.width / 2;

    setIndicatorStyle({
      width,
      left: center,
    });
  }, [value]);

  React.useLayoutEffect(() => {
    calculateIndicator();
  }, [calculateIndicator, children]);

  React.useEffect(() => {
    const observer = new ResizeObserver(() => {
      calculateIndicator();
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [calculateIndicator]);

  React.useEffect(() => {
    const id = setTimeout(calculateIndicator, 0);
    return () => clearTimeout(id);
  }, [calculateIndicator]);

  return (
    <SegmentedContext.Provider
      value={{
        value,
        onChange,
        itemRefs: itemRefs.current,
        registerItem
      }}
    >
      <Box
        ref={containerRef}
        display="flex"
        style={{
          position: "relative",
          borderBottom: "1px solid var(--hui-tertiary-theme-color)",
          overflow: "hidden",
          flex: flex || "auto",
        }}
      >
        {children}

        <Box
          height="2px"
          width={`${indicatorStyle.width}px`}
          style={{
            position: "absolute",
            bottom: 0,
            left: indicatorStyle.left,
            transform: "translateX(-50%)",
            background: "var(--hui-primary-theme-color)",
            transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </Box>
    </SegmentedContext.Provider>
  );
}