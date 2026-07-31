import { Button, ButtonProps } from "..";
import { useRailContext } from "./rail-context";

interface RailNextButtonProps extends ButtonProps {
  isMobile?: boolean;
}

export const RailNextButton = ({ isMobile, ...rest }: RailNextButtonProps) => {
  const { scrollNext } = useRailContext();

  return (
    <Button onClick={scrollNext} style={{ height: isMobile ? "90px" : "120px" }} {...rest} >
    </Button>
  );
};