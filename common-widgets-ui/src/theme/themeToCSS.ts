import { HockeyTheme } from './tokens';

/**
 * Transforms a HEX color into RGBA
 * @param hex - Color in the format #RRGGBB o RRGGBB
 * @param alpha - Opacity between 0 and 1
 * @returns an array of RGBA values as strings: [r, g, b, a]
 */
const makePaler = (hex: string, alpha: number = 1): string => {
  let color = hex.startsWith('#') ? hex.slice(1) : hex;

  if (color.length === 3) {
    color = color.split('').map(char => char + char).join('');
  }

  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);

  const blend = (c: number) =>
    Math.round((1 - alpha) * 255 + alpha * c);

  const toHex = (c: number) =>
    c.toString(16).padStart(2, "0");

  return `#${toHex(blend(r))}${toHex(blend(g))}${toHex(blend(b))}`;
};

export function themeToCSSVars(theme: HockeyTheme) {
  return {
    '--hui-primary-text-color': theme.colors.textPrimary,
    '--hui-secondary-text-color': theme.colors.textSecondary,
    '--hui-primary-theme-color': theme.colors.themePrimary,
    '--hui-alternative-theme-color': theme.colors.themeAlternative,
    '--hui-secondary-theme-color': theme.colors.themeSecondary,
    '--hui-tertiary-theme-color': theme.colors.themeTertiary,
    '--hui-pale-tertiary-theme-color': makePaler(theme.colors.themeTertiary, 0.5),
    '--hui-strips-theme-color': makePaler(theme.colors.themeTertiary, 0.1),
    '--hui-font-family': theme.typography.fontFamily,
    '--hui-radius-xs': '4px',
    '--hui-radius-sm': '6px',
    '--hui-radius-md': '8px',
    '--hui-radius-lg': '12px',
    '--hui-radius-xl': '16px',
    '--hui-radius-full': '50%'
  } as React.CSSProperties;
}