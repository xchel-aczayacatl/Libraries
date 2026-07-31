import React from "react";
import { Box } from "../box";
import { Text } from "../text";
import {
  getCalendarDays,
  isSameDay,
  isBetween,
  isDisabled,
  addMonths
} from "../../utils/dateUtils";
import { Stack } from "../stack";

interface CalendarProps {
  value?: Date;
  range?: { start?: Date; end?: Date };
  onSelect: (date: Date) => void;

  minDate?: Date;
  maxDate?: Date;
  isMobile?: boolean;
}

export function Calendar({
  value,
  range,
  onSelect,
  minDate,
  maxDate,
  isMobile
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());
  const [direction, setDirection] = React.useState<"left" | "right">("right");

  const days = getCalendarDays(currentMonth);
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const goNext = () => {
    setDirection("right");
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const goPrev = () => {
    setDirection("left");
    setCurrentMonth(addMonths(currentMonth, -1));
  };

  return (
    <Box>
      <Box display="flex" justify="space-between" align="center" margin="sm">
        <button onClick={goPrev}>←</button>

        <Text>
          {currentMonth.toLocaleString("en-US", {
            month: "long",
            year: "numeric"
          })}
        </Text>

        <button onClick={goNext}>→</button>
      </Box>

      <Box display="grid" gridTemplateColumns="repeat(7, 1fr)" margin="xs" gap="xs">
        {weekDays.map((day) => (
          <Text variant="overline" key={day} align="center">
            {day}
          </Text>
        ))}
      </Box>

      <Box
        key={currentMonth.toISOString()}
        display="grid"
        gridTemplateColumns="repeat(7, 1fr)"
        margin="xs"
        gap="xs"
        style={{
          animation:
            direction === "right"
              ? "slideLeft 0.25s ease"
              : "slideRight 0.25s ease"
        }}
      >
        {days.map((day) => {
          const disabled = isDisabled(day, minDate, maxDate);

          const selected = isSameDay(day, value);

          const inRange = isBetween(day, range?.start, range?.end);

          const isCurrentMonth =
            day.getMonth() === currentMonth.getMonth();

          return (
            <Box
              as="button"
              width="100%"
              background={selected
                  ? "pale-tertiary-theme-color"
                  : inRange
                  ? "primary-theme-color"
                  : undefined}
              key={day.toISOString()}
              onClick={() => !disabled && onSelect(day)}
              padding="xs"
              radius="full"
              style={{
                minWidth: 0,
                opacity: isCurrentMonth ? 1 : 0.4,
                aspectRatio: "1 / 1",
                cursor: disabled ? "not-allowed" : "pointer",
                pointerEvents: disabled ? "none" : "auto"
              }}
            >
              <Stack direction="row" align="center" justify="center" height="100%">
                <Text align="left" color={inRange ? "secondary-text-color" : "primary-text-color"}>
                  {day.getDate()}
                </Text>
              </Stack>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}