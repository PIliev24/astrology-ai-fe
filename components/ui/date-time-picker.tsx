"use client";

import { useState, useMemo } from "react";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";

interface DateTimePickerProps {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  disabled?: boolean;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = Array.from({ length: 60 }, (_, i) => i);

function TimeSelectors({
  hour,
  minute,
  onHourChange,
  onMinuteChange,
  disabled,
}: {
  hour: number;
  minute: number;
  onHourChange: (h: number) => void;
  onMinuteChange: (m: number) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1">
        <label className="text-muted-foreground mb-1 block text-xs">Hour</label>
        <Select value={String(hour)} onValueChange={(v) => onHourChange(Number(v))} disabled={disabled}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {HOURS.map((h) => (
              <SelectItem key={h} value={String(h)}>
                {String(h).padStart(2, "0")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <span className="text-muted-foreground mt-5 text-lg">:</span>
      <div className="flex-1">
        <label className="text-muted-foreground mb-1 block text-xs">Minute</label>
        <Select value={String(minute)} onValueChange={(v) => onMinuteChange(Number(v))} disabled={disabled}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MINUTES.map((m) => (
              <SelectItem key={m} value={String(m)}>
                {String(m).padStart(2, "0")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function DateTimePickerContent({
  value,
  onChange,
  disabled,
  onClose,
}: DateTimePickerProps & { onClose?: () => void }) {
  const hour = value ? value.getHours() : 0;
  const minute = value ? value.getMinutes() : 0;

  const handleDateSelect = (selectedDate: Date | null) => {
    if (!selectedDate) {
      onChange(undefined);
      return;
    }
    const newDate = new Date(selectedDate);
    newDate.setHours(hour, minute, 0, 0);
    onChange(newDate);
  };

  const handleHourChange = (h: number) => {
    const base = value ? new Date(value) : new Date();
    base.setHours(h, minute, 0, 0);
    onChange(base);
  };

  const handleMinuteChange = (m: number) => {
    const base = value ? new Date(value) : new Date();
    base.setHours(hour, m, 0, 0);
    onChange(base);
  };

  return (
    <div className="flex flex-col gap-3 p-3">
      <Calendar mode="single" selected={value} onSelect={handleDateSelect} disabled={disabled} />
      <div className="border-t pt-3">
        <TimeSelectors
          hour={hour}
          minute={minute}
          onHourChange={handleHourChange}
          onMinuteChange={handleMinuteChange}
          disabled={disabled}
        />
      </div>
      {onClose && (
        <Button variant="outline" size="sm" onClick={onClose} className="mt-1 w-full">
          Done
        </Button>
      )}
    </div>
  );
}

export function DateTimePicker({ value, onChange, disabled }: DateTimePickerProps) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();

  const formattedValue = useMemo(() => {
    if (!value) return "Select date & time";
    return format(value, "d MMM yyyy, HH:mm");
  }, [value]);

  const triggerButton = (
    <Button
      variant="outline"
      className={cn("w-full justify-start text-left font-normal", !value && "text-muted-foreground")}
      disabled={disabled}
    >
      <CalendarIcon className="mr-2 h-4 w-4" />
      {formattedValue}
    </Button>
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>{triggerButton}</DrawerTrigger>
        <DrawerContent>
          <DrawerTitle className="sr-only">Select date and time</DrawerTitle>
          <DateTimePickerContent
            value={value}
            onChange={onChange}
            disabled={disabled}
            onClose={() => setOpen(false)}
          />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{triggerButton}</PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <DateTimePickerContent value={value} onChange={onChange} disabled={disabled} />
      </PopoverContent>
    </Popover>
  );
}
