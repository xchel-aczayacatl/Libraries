import { Box } from "./box";

interface SpinnerProps {
  size?: number;
}

export function Spinner({
  size = 24
}: SpinnerProps) {
  return (
    <>
      <style>
        {`
          @keyframes hui-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      <Box
        width={`${size}px`}
        height={`${size}px`}
        radius="full"
        style={{
          border: "3px solid var(--hui-alternative-theme-color)",
          borderTopColor: "transparent",
          animation: "hui-spin 0.8s linear infinite"
        }}
      />
    </>
  );
}