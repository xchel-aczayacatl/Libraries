import React from 'react';
import { Box, BoxOwnProps } from './box';

type ContainerSize = 'sm' | 'md' | 'lg' | 'full';

interface ContainerProps extends BoxOwnProps, React.HTMLAttributes<HTMLElement> {
  size?: ContainerSize;
  padding?: string;
  children: React.ReactNode;
}

export function Container({
  size = 'lg',
  padding,
  style,
  children,
  ...rest
}: ContainerProps) {

  const maxWidthMap: Record<ContainerSize, string> = {
    sm: '600px',
    md: '960px',
    lg: '1200px',
    full: '100%',
  };

  return (
    <Box
      margin='16px'
      padding={padding || 'clamp(8px, 4vw, 16px)'}
      style={{
        width: '100%',
        maxWidth: maxWidthMap[size],
        ...style,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}