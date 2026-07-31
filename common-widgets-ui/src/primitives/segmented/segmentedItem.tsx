import React from "react";
import { Box } from "../box";
import { Text } from "../text";
import { useSegmented } from "./segmentedControl";

type TextVariant =
  | 'display'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'caption'
  | 'overline';

interface SegmentedItemProps {
  value: string;
  textVariant?: TextVariant;
  children: React.ReactNode;
}

export function SegmentedItem({
  value,
  textVariant,
  children
}: SegmentedItemProps) {
  const { value: selected, onChange, registerItem } = useSegmented();

  const isActive = selected === value;

  return (
    <Box
      as="button"
      display="flex"
      padding="1vh 2vw"
      ref={(el: HTMLButtonElement | null) => {
        registerItem(value, el);
      }}
      onClick={() => onChange?.(value)}
      style={{
        flex: 1,
        border: "none",
        background: "transparent",
        cursor: "pointer",
      }}
      align="center"
      justify="center"
    >
      <Text
        variant={textVariant ? textVariant : "body"}
        color={isActive ? "primary-theme-color" : "tertiary-theme-color"}
      >
        {children}
      </Text>
    </Box>
  );
}