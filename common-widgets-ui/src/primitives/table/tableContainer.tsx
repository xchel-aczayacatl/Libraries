import React, { forwardRef } from 'react'
import { Box } from '../box'

export const TableContainer = forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof Box>
>((props, ref) => {
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  const isDown = React.useRef(false);
  const startX = React.useRef(0);
  const scrollLeft = React.useRef(0);

  const [canDrag, setCanDrag] = React.useState(false);

  const checkOverflow = React.useCallback(() => {
    const el = containerRef.current;
    if (!el) return;

    setCanDrag(el.scrollWidth > el.clientWidth);
  }, []);

  React.useLayoutEffect(() => {
    checkOverflow();
  }, [checkOverflow, props.children]);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      checkOverflow();
    });

    observer.observe(el);

    if (el.firstElementChild) {
      observer.observe(el.firstElementChild);
    }

    return () => observer.disconnect();
  }, [checkOverflow]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!canDrag) return;

    const target = e.target as HTMLElement;

    if (target.closest('[data-sticky="true"]')) return;

    isDown.current = true;
    startX.current = e.pageX - (containerRef.current?.offsetLeft || 0);
    scrollLeft.current = containerRef.current?.scrollLeft || 0;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
  };

  const handleMouseUp = () => {
    isDown.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current || !canDrag) return;

    e.preventDefault();

    const x = e.pageX - (containerRef.current?.offsetLeft || 0);
    const walk = (x - startX.current) * 1.2;

    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollLeft.current - walk;
    }
  };

  return (
    <Box
      ref={(node) => {
        containerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as any).current = node;
      }}
      width="100%"
      style={{
        overflowX: "auto",
        overflowY: "hidden",
        position: "relative",
        WebkitOverflowScrolling: "touch",

        cursor: canDrag
          ? isDown.current
            ? "grabbing"
            : "grab"
          : "default",
      }}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      {...props}
    />
  );
});

TableContainer.displayName = 'TableContainer';