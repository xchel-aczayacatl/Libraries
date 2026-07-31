import React from "react";
import { RailContext } from "./rail-context";

type RailInitialPosition =
  | "start"
  | "end";

interface RailProps {
  children: React.ReactNode;
  initialPosition?: RailInitialPosition;
}

export const Rail: React.FC<RailProps> = ({
  children,
  initialPosition = "start"
}) => {

  const viewportRef =
    React.useRef<HTMLDivElement>(null);

  const trackRef =
    React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {

    const viewport =
      viewportRef.current;

    const track =
      trackRef.current;

    if (!viewport || !track) {
      return;
    }

    const frame =
      requestAnimationFrame(() => {

        switch (initialPosition) {

          case "start":
            viewport.scrollLeft = 0;
            break;

          case "end":
            viewport.scrollLeft =
              track.scrollWidth -
              viewport.clientWidth;
            break;

        }

      });

    return () => {
      cancelAnimationFrame(frame);
    };

  }, [initialPosition]);

  const scrollNext = () => {
    if (viewportRef.current) {
      viewportRef.current.scrollBy({
        left: viewportRef.current.clientWidth,
        behavior: "smooth"
      });
    }
  };

  const scrollPrevious = () => {
    if (viewportRef.current) {
      viewportRef.current.scrollBy({
        left: -viewportRef.current.clientWidth,
        behavior: "smooth"
      });
    }
  };

  const value = React.useMemo(
    () => ({
      viewportRef,
      trackRef,
      scrollNext,
      scrollPrevious
    }),
    []
  );

  return (
    <RailContext.Provider value={value}>
      {children}
    </RailContext.Provider>
  );
};