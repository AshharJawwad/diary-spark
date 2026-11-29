"use client";

import { ChevronDown } from "lucide-react";
import { Select } from "@base-ui/react/select";

export default function DropDownBtn({
  options = [],
  value,
  onChange,
  placeholder = "Select an option",
  label = placeholder,
  hideScrollbar = false,
}) {
  // Hide the scrollbar without disabling scrolling.
  const scrollbarClasses = hideScrollbar
    ? "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    : "";

  // Base UI handles keyboard navigation and lets us style each option.
  return (
    <div className="relative min-w-0 flex-1">
      <Select.Root items={options} value={value ?? null} onValueChange={onChange} modal={false}>
        <Select.Trigger
          aria-label={label}
          className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2 text-left text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Select.Value placeholder={placeholder} className="truncate" />
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        </Select.Trigger>

        {/* Keep the menu inside the search area so selecting an option counts as an inside click. */}
        <Select.Positioner alignItemWithTrigger={false} sideOffset={4} className="z-20 w-(--anchor-width)">
          <Select.Popup className={`max-h-[min(15rem,var(--available-height))] overflow-y-auto rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-lg ${scrollbarClasses}`}>
            {options.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                className="cursor-pointer rounded-lg px-2 py-1.5 outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-selected:font-semibold"
              >
                <Select.ItemText>{option.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Root>
    </div>
  );
}
