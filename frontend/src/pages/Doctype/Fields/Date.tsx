import { useState, useEffect } from "react";
import { Button } from "@heroui/button";
import { DatePicker } from "@heroui/date-picker";
import {
  parseDate,
  today,
  CalendarDate,
  getLocalTimeZone,
} from "@internationalized/date";

function normalizeDate(input?: string | CalendarDate): CalendarDate | null {
  if (!input) return null;

  // Already a CalendarDate (from DatePicker onChange)
  if (typeof input === "object" && "calendar" in input) {
    return input as CalendarDate;
  }

  if (typeof input === "string") {
    try {
      return parseDate(input); // ISO format like "2025-09-24"
    } catch {
      const now = today(getLocalTimeZone());
      switch (input.toLowerCase()) {
        case "today":
          return now;
        case "tomorrow":
          return now.add({ days: 1 });
        case "yesterday":
          return now.subtract({ days: 1 });
        default:
          return null;
      }
    }
  }

  return null;
}

function toISO(date: CalendarDate | null): string | null {
  if (!date) return null;
  return date.toString();
}

const DateField = ({
  field,
  value,
  onChange,
  readOnly,
  required,
  isHidden,
  fdefault,
}: any) => {
  const [selected, setSelected] = useState<CalendarDate | null>(
    normalizeDate(value) ?? normalizeDate(fdefault)
  );

  useEffect(() => {
    setSelected(normalizeDate(value) ?? normalizeDate(fdefault));
  }, [value, fdefault]);

  const handleSetToday = () => {
    const todayDate = today(getLocalTimeZone());
    setSelected(todayDate);
    onChange?.(toISO(todayDate));
  };

  return (
    <DatePicker
      isDisabled={readOnly}
      isRequired={required}
      hidden={isHidden}
      label={field.field_label}
      value={selected}
      onChange={(v) => {
        const normalized = normalizeDate(v);
        setSelected(normalized);
        onChange?.(toISO(normalized));
      }}
      CalendarBottomContent={
        <div className="flex justify-center p-2 border-t border-divider">
          <Button
            color="primary"
            variant="flat"
            onPress={handleSetToday}
            className="w-full"
          >
            Today
          </Button>
        </div>
      }
    />
  );
};

export default DateField;
