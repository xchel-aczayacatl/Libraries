import React from "react";

export interface BoxOwnProps {
  display?: React.CSSProperties['display'];
  direction?: 'row' | 'column';
  boxSizing?: React.CSSProperties['boxSizing'];

  align?: React.CSSProperties['alignItems'];
  justify?: React.CSSProperties['justifyContent'];

  gridTemplateColumns?: React.CSSProperties['gridTemplateColumns'];
  gridTemplateRows?: React.CSSProperties['gridTemplateRows'];
  gridColumn?: React.CSSProperties['gridColumn'];
  gridRow?: React.CSSProperties['gridRow'];

  placeItems?: React.CSSProperties['placeItems'];
  placeContent?: React.CSSProperties['placeContent'];

  gap?: string;
  padding?: string;
  margin?: string;

  background?:
  | 'primary-theme-color'
  | 'alternative-theme-color'
  | 'secondary-theme-color'
  | 'tertiary-theme-color'
  | 'pale-tertiary-theme-color';
  radius?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

  width?: string;
  height?: string;

  responsive?: boolean;
}

type SpacingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const spacingMap: Record<SpacingSize, string> = {
  xs: 'clamp(4px, 1vw, 6px)',
  sm: 'clamp(6px, 1.5vw, 10px)',
  md: 'clamp(8px, 2vw, 16px)',
  lg: 'clamp(12px, 3vw, 24px)',
  xl: 'clamp(16px, 4vw, 32px)'
};

type PolymorphicProps<E extends React.ElementType> =
  BoxOwnProps &
  Omit<React.ComponentPropsWithoutRef<E>, keyof BoxOwnProps> & {
    as?: E;
  };

type BoxComponent = <E extends React.ElementType = 'div'>(
  props: PolymorphicProps<E> & {
    ref?: React.ComponentPropsWithRef<E>['ref'];
  }
) => React.ReactElement | null;

const BoxBase = React.forwardRef(
  (props: any, ref: any) => {
    const {
      as,
      display,
      direction,
      align,
      justify,
      gridTemplateColumns,
      gridTemplateRows,
      gridColumn,
      gridRow,
      placeItems,
      placeContent,
      gap,
      padding,
      margin,
      background,
      radius,
      width,
      height,
      style,
      children,
      ...rest
    } = props;

    const Component = as || 'div';

    const resolveSpacing = (value?: string) => {
      if (!value) return undefined;
      return spacingMap[value as SpacingSize] || value;
    };

    const computedStyle: React.CSSProperties = {
      boxSizing: 'border-box',
      ...style,
      gap: resolveSpacing(gap),
      padding: resolveSpacing(padding),
      margin: resolveSpacing(margin),
      width,
      height,
    };

    if (background !== undefined) {
      computedStyle.background = `var(--hui-${background})`;
    }

    if (radius !== undefined) {
      computedStyle.borderRadius = `var(--hui-radius-${radius})`;
    }

    if (display !== undefined) {
      computedStyle.display = display;
    }

    if (computedStyle.display === 'flex' || computedStyle.display === 'inline-flex') {
      if (direction) computedStyle.flexDirection = direction;
      if (align) computedStyle.alignItems = align;
      if (justify) computedStyle.justifyContent = justify;
    }

    if (computedStyle.display === 'grid' || computedStyle.display === 'inline-grid') {
      if (gridTemplateColumns) computedStyle.gridTemplateColumns = gridTemplateColumns;
      if (gridTemplateRows) computedStyle.gridTemplateRows = gridTemplateRows;
      if (gridColumn) computedStyle.gridColumn = gridColumn;
      if (gridRow) computedStyle.gridRow = gridRow;
      if (placeItems) computedStyle.placeItems = placeItems;
      if (placeContent) computedStyle.placeContent = placeContent;
    }

    return (
      <Component
        ref={ref}
        style={computedStyle}
        {...rest}
      >
        {children}
      </Component>
    );
  }
);

export const Box = BoxBase as unknown as BoxComponent;

(Box as React.NamedExoticComponent).displayName = 'Box';