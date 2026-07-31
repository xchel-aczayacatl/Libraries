import { Image } from "./image";

interface PlayerAvatarProps {
  src?: string;
  name: string;
  size?: number;
  shrink?: number;
}

export function PlayerAvatar({ src, name, size = 40, shrink }: PlayerAvatarProps) {
  return (
    <Image
      src={src}
      alt={name}
      width={size}
      height={size}
      radius="full"
      flexShrink={shrink}
    />
  );
}