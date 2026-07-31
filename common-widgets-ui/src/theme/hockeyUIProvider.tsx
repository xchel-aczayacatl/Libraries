import React from 'react';
import { HockeyTheme } from './tokens';
import { defaultTheme } from './defaultTheme';
import { themeToCSSVars } from './themeToCSS';

type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object
  ? DeepPartial<T[P]>
  : T[P];
};

function mergeTheme(
  base: HockeyTheme,
  override?: DeepPartial<HockeyTheme>
): HockeyTheme {
  if (!override) return base;

  return {
    ...base,
    ...override,
    colors: {
      ...base.colors,
      ...override.colors
    },
    typography: {
      ...base.typography,
      ...override.typography
    }
  };
}

export function HockeyUIProvider({
  theme,
  children
}: {
  theme?: DeepPartial<HockeyTheme>;
  children: React.ReactNode;
}) {
  const mergedTheme = mergeTheme(defaultTheme, theme);
  const cssVars = themeToCSSVars(mergedTheme);

  return (
    <div className='hui-root' style={cssVars}>
      {children}
    </div>
  );
}