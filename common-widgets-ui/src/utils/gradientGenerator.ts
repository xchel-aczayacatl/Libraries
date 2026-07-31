interface RGB {
  r: number;
  g: number;
  b: number;
}

const RED: RGB = { r: 215, g: 21, b: 21 };
const WHITE: RGB = { r: 255, g: 255, b: 255 };
const GREEN: RGB = { r: 0, g: 155, b: 85 };

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function interpolateColor(
  start: RGB,
  end: RGB,
  t: number
): RGB {
  return {
    r: Math.round(lerp(start.r, end.r, t)),
    g: Math.round(lerp(start.g, end.g, t)),
    b: Math.round(lerp(start.b, end.b, t)),
  };
}

function rgbToHex({ r, g, b }: RGB): string {
  return (
    "#" +
    [r, g, b]
      .map(v => v.toString(16).padStart(2, "0"))
      .join("")
  ).toUpperCase();
}

export function probabilityColor(probability: number): string {

  if (probability <= 50) {
    const t = probability / 50;
    return rgbToHex(
      interpolateColor(RED, WHITE, t)
    );
  }

  const t = (probability - 50) / 50;
  return rgbToHex(
    interpolateColor(WHITE, GREEN, t)
  );
}