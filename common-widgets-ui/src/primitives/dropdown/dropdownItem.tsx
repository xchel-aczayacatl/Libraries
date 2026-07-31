import { useDropdownContext } from "./dropdown-context";
import { Box } from "../box";

interface DropdownItemProps {
  onSelect?: () => void;
  children: React.ReactNode;
}

export const DropdownItem: React.FC<DropdownItemProps> = ({
  onSelect,
  children,
}) => {
  const { setOpen } = useDropdownContext();

  const handleClick = () => {
    onSelect?.();
    setOpen(false);
  };

  return (
    <Box
      as="div"
      onClick={handleClick}
      padding="md"
      style={{
        cursor: "pointer",
        whiteSpace: "normal",
        wordBreak: "break-word",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.background = "#f3f4f6")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.background = "transparent")
      }
    >
      {children}
    </Box>
  );
};