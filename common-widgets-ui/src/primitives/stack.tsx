import React from 'react';
import { Box, BoxOwnProps } from './box';

interface StackProps extends BoxOwnProps, React.HTMLAttributes<HTMLElement> {
  direction?: 'row' | 'column';
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
  margin?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
  align?: React.CSSProperties['alignItems'];
  justify?: React.CSSProperties['justifyContent'];
  wrap?: boolean;
  responsive?: boolean;
  children: React.ReactNode;
}

type SpacingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const spacingMap: Record<SpacingSize, string> = {
  xs: 'clamp(4px, 1vw, 6px)',
  sm: 'clamp(6px, 1.5vw, 10px)',
  md: 'clamp(8px, 2vw, 16px)',
  lg: 'clamp(12px, 3vw, 24px)',
  xl: 'clamp(16px, 4vw, 32px)'
};

export function Stack({
  direction = 'column',
  spacing = 'md',
  padding,
  margin,
  align,
  justify,
  wrap = false,
  responsive = true,
  style,
  children,
  ...rest
}: StackProps) {

  const resolveSpacing = (value?: string) => {
    if (!value) return undefined;
    if (!responsive) return value;
    return spacingMap[value as SpacingSize] || value;
  };

  return (
    <Box
      display="flex"
      direction={direction}
      align={align}
      justify={justify}
      gap={resolveSpacing(spacing)}
      padding={resolveSpacing(padding)}
      margin={resolveSpacing(margin)}
      style={{
        flexWrap: wrap ? 'wrap' : undefined,
        ...style
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}