import { Image } from "./image";

interface TeamLogoProps {
  src?: string;
  alt?: string;
  size?: number;
  shrink?: number;
}

export function TeamLogo({ src, alt, size = 32, shrink }: TeamLogoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      fit="contain"
      flexShrink={shrink}
    />
  );
}