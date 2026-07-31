import React from "react";
import { Drawer, DrawerContent, DrawerTrigger } from "../drawer";
import { Box } from "../box";
import { Calendar } from "./calendar";
import { Dropdown, DropdownContent, DropdownTrigger } from "../dropdown";

interface Props {
  value?: Date;
  onChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  children: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
  container?: HTMLElement | null;
  isMobile?: boolean;
}

export function DatePicker({
  value,
  onChange,
  minDate,
  maxDate,
  children,
  container,
  isMobile
}: Props) {
  const [open, setOpen] = React.useState(false);

  return isMobile ? (
    <Drawer open={open} onOpenChange={setOpen} container={container}>
      <DrawerTrigger>{children}</DrawerTrigger>

      <DrawerContent side="bottom" width="55%">
        <Box padding="md">
          <Calendar
            value={value}
            minDate={minDate}
            maxDate={maxDate}
            onSelect={(date) => {
              onChange?.(date);
              setOpen(false);
            }}
          />
        </Box>
      </DrawerContent>
    </Drawer>
  ) : (
    <Dropdown container={container}>
      <DropdownTrigger asChild={true}>
        {children}
      </DropdownTrigger>
      <DropdownContent>
        <Calendar
          value={value}
          minDate={minDate}
          maxDate={maxDate}
          onSelect={(date) => {
            onChange?.(date);
            setOpen(false);
          }}
        />
      </DropdownContent>
    </Dropdown>
  );
}