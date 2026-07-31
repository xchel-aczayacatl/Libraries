import { Box } from "../box";
import { Text } from "../text"

type TextVariant =
  | 'display'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'caption'
  | 'overline';

interface StatBarProps {
  leftValue: number;
  rightValue: number;
  label: string;
  textVariant?: TextVariant;
  leftText?: string;
  rightText?: string;
}

export function StatBar({ leftValue, rightValue, label, textVariant, leftText, rightText }: StatBarProps) {
  const total = leftValue + rightValue;

  const leftPercent = (leftValue / total) * 100;
  const rightPercent = (rightValue / total) * 100;

  return (
    <Box display="flex" direction="column" gap="xs" width="100%">
      
      <Box display="flex" justify="space-between" align="center">
        <Text variant={textVariant ? textVariant : "body"}>{leftText ? leftText : leftValue}</Text>
        <Text variant={textVariant ? textVariant : "body"} align="center">{label}</Text>
        <Text variant={textVariant ? textVariant : "body"} align="right">{rightText ? rightText : rightValue}</Text>
      </Box>

      <Box
        height="6px"
        background="pale-tertiary-theme-color"
        display="flex"
        style={{
          overflow: "hidden"
        }}
      >
        <Box
          background="primary-theme-color"
          width= {leftPercent+"%"}
          style={{
            borderRadius: "12px 0px 0px 12px"
          }}
        />

        <Box
          background="alternative-theme-color"
          width= {rightPercent+"%"}
          style={{
            borderRadius: "12px 0px 0px 12px"
          }}
        />
      </Box>
    </Box>
  );
}