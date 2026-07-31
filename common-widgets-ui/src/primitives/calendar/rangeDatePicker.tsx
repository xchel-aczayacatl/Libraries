import React from "react";
import { Drawer, DrawerContent, DrawerTrigger } from "../drawer";
import { Box } from "../box";
import { Calendar } from "./calendar";
import { isDisabled } from "../../utils/dateUtils";
import { Dropdown, DropdownContent, DropdownTrigger } from "../dropdown";

interface Range {
  start?: Date;
  end?: Date;
}

interface Props {
  value?: Range;
  onChange?: (range: Range) => void;
  minDate?: Date;
  maxDate?: Date;
  children: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
  container?: HTMLElement | null;
  isMobile?: boolean;
}

export function DateRangePicker({
  value,
  onChange,
  minDate,
  maxDate,
  children,
  container,
  isMobile
}: Props) {
  const [open, setOpen] = React.useState(false);
  const [temp, setTemp] = React.useState<Range>(value ?? {});

  React.useEffect(() => {
    setTemp(value ?? {});
  }, [value]);

  function handleSelect(date: Date) {
    if (isDisabled(date, minDate, maxDate)) return;

    if (!temp.start || temp.end) {
      setTemp({ start: date, end: undefined });
    } else {
      let start = temp.start;
      let end = date;

      if (end < start) [start, end] = [end, start];

      if (minDate && start < minDate) start = minDate;
      if (maxDate && end > maxDate) end = maxDate;

      onChange?.({ start, end });
      setTemp({});
      setOpen(false);
    }
  }

  return isMobile ? (
      <Drawer open={open} onOpenChange={setOpen} container={container}>
        <DrawerTrigger>{children}</DrawerTrigger>
  
        <DrawerContent side="bottom" width="55%">
          <Box padding="md">
            <Calendar
              range={temp}
              minDate={minDate}
              maxDate={maxDate}
              onSelect={handleSelect}
            />
          </Box>
        </DrawerContent>
      </Drawer>
    ) : (
      <Dropdown container={container}>
        <DropdownTrigger>{children}</DropdownTrigger>
        <DropdownContent>
          <Calendar
            range={temp}
            minDate={minDate}
            maxDate={maxDate}
            onSelect={handleSelect}
          />
        </DropdownContent>
      </Dropdown>
    );
}