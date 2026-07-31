import React from 'react';
import { Box } from './box';

type BadgeVariant = 'final' | 'inprogress' | 'upcoming' | 'goals';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

export function Badge({
  variant = 'final',
  style,
  children,
  ...rest
}: BadgeProps) {

  const backgroundMap: Record<BadgeVariant, string> = {
    final: 'var(--hui-tertiary-theme-color)',
    inprogress: 'var(--hui-primary-theme-color)',
    upcoming: 'var(--hui-alternative-theme-color)',
    goals: 'var(--hui-pale-tertiary-theme-color)',
  };

  return (
    <Box
      as="span"
      display='inline-flex'
      align='center'
      justify='center'
      padding='8px'
      radius={variant==='goals' ? 'sm' : 'md'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: backgroundMap[variant],
        color: 'var(--hui-secondary-text-color)',
        lineHeight: 1,
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}