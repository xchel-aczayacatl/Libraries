import React, { JSX } from 'react';

type TextVariant =
  | 'display'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'caption'
  | 'overline';

type TextColor =
  | 'primary-text-color'
  | 'secondary-text-color'
  | 'primary-theme-color'
  | 'alternative-theme-color'
  | 'secondary-theme-color'
  | 'tertiary-theme-color';

type TextOwnProps = {
  variant?: TextVariant;
  color?: TextColor;
  weight?: 200 | 300 | 400 | 500 | 600 | 700;
  align?: 'left' | 'center' | 'right';
  truncate?: boolean;
  responsive?: boolean;
};

type TextProps<T extends React.ElementType> =
  TextOwnProps & {
    as?: T;
  } & Omit<
    React.ComponentPropsWithoutRef<T>,
    keyof TextOwnProps | 'as'
  >;

const variantResponsiveSizes: Record<TextVariant, string> = {
  display: 'clamp(28px, 4vw, 40px)',
  title: 'clamp(20px, 3vw, 28px)',
  subtitle: 'clamp(16px, 2.5vw, 20px)',
  body: 'clamp(14px, 2vw, 16px)',
  caption: 'clamp(12px, 1.5vw, 14px)',
  overline: 'clamp(10px, 1.5vw, 12px)'
};

const variantFixedSizes: Record<TextVariant, string> = {
  display: '40px',
  title: '28px',
  subtitle: '20px',
  body: '16px',
  caption: '14px',
  overline: '12px'
};

export function Text<T extends React.ElementType = 'span'>({
  as,
  variant = 'body',
  color = 'primary-text-color',
  weight = 400,
  align = 'left',
  truncate = false,
  responsive = true,
  style,
  ...rest
}: TextProps<T>) {
  const Component = as || 'span';

  const fontSize = responsive
    ? variantResponsiveSizes[variant]
    : variantFixedSizes[variant];

  return (
    <Component
      style={{
        fontFamily: 'var(--hui-font-family)',
        fontSize,
        fontWeight: weight,
        color: `var(--hui-${color})`,
        textAlign: align,
        whiteSpace: truncate ? 'nowrap' : undefined,
        overflow: truncate ? 'hidden' : undefined,
        textOverflow: truncate ? 'ellipsis' : undefined,
        ...style
      }}
      {...rest}
    />
  );
}