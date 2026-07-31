import React from 'react';
import { Box, BoxOwnProps } from './box';

type CardVariant = 'elevated' | 'outlined' | 'subtle';

interface CardProps extends BoxOwnProps, React.HTMLAttributes<HTMLElement> {
  variant?: CardVariant;
  padding?: string;
  interactive?: boolean;
  background?:
    | 'primary-theme-color'
    | 'alternative-theme-color'
    | 'secondary-theme-color'
    | 'tertiary-theme-color'
    | 'pale-tertiary-theme-color';
  children: React.ReactNode;
}

export function Card({
  variant = 'elevated',
  padding = 'sm',
  interactive = false,
  background = 'secondary-theme-color',
  style,
  children,
  ...rest
}: CardProps) {

  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'outlined':
        return {
          border: '1px solid rgba(0,0,0,0.15)',
          background: background,
        };
      case 'subtle':
        return {
          background: background,
        };
      case 'elevated':
      default:
        return {
          background: background,
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        };
    }
  };

  return (
    <Box
      style={{
        borderRadius: 'sm',
        padding: padding,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: interactive ? 'pointer' : undefined,
        ...(interactive && {
          ':hover': {
            transform: 'translateY(-2px)',
          }
        }),
        ...getVariantStyles(),
        ...style,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}