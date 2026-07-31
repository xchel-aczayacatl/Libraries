import React from "react";
import { Box } from "./box";
import {
  isImageCached,
  markImageAsLoaded,
  loadImageWithRetry,
} from "../utils/imageCache";

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  width?: number | string;
  height?: number | string;
  radius?: "sm" | "md" | "lg" | "full";
  fit?: React.CSSProperties["objectFit"];
  flexShrink?: number;
}

function normalizeSize(value?: number | string) {
  if (typeof value === "number") return `${value}px`;
  return value;
}

export function Image({
  src,
  fallbackSrc,
  width,
  height,
  radius,
  fit = "cover",
  flexShrink,
  style,
  ...rest
}: ImageProps) {
  const [imgSrc, setImgSrc] = React.useState(src);
  const [loaded, setLoaded] = React.useState(() => isImageCached(src));
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    if (!src) return;

    setImgSrc(src);
    setError(false);

    if (isImageCached(src)) {
      setLoaded(true);
      return;
    }

    setLoaded(false);

    loadImageWithRetry(src, 2, 250)
      .then(() => {
        markImageAsLoaded(src);
        setLoaded(true);
      })
      .catch(() => {
        setError(true);

        if (fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      });
  }, [src, fallbackSrc]);

  return (
    <Box
      display="flex"
      align="center"
      justify="center"
      width={normalizeSize(width)}
      height={normalizeSize(height)}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: radius ? `var(--hui-radius-${radius})` : undefined,
        flexShrink,
      }}
    >
      {!loaded && (
        <Box
          style={{
            position: "absolute",
            inset: 0,
            background: "var(--hui-theme-tertiary)",
          }}
        />
      )}

      <Box
        as="img"
        src={imgSrc}
        width="100%"
        height="100%"
        loading="lazy"
        decoding="async"
        style={{
          objectFit: fit,
          display: "block",
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.2s ease",
          flexShrink,
          ...style,
        }}
        {...rest}
      />
    </Box>
  );
}