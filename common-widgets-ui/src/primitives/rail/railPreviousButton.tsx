import { Button, ButtonProps } from "..";
import { useRailContext } from "./rail-context";

interface RailPreviousButtonProps extends ButtonProps {
  isMobile?: boolean;
}

export const RailPreviousButton = ({ isMobile, ...rest }: RailPreviousButtonProps) => {
  const { scrollPrevious } = useRailContext();

  return (
    <Button onClick={scrollPrevious} style={{ height: isMobile ? "90px" : "120px" }} {...rest}>
    </Button>
  );
};