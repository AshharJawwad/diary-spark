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
  searchId,
}) {
  // Hide the scrollbar without disabling scrolling.
  const scrollbarClasses = hideScrollbar
    ? "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    : "";

  // Base UI handles keyboard navigation and lets us style each option.
  return (
    <div className="relative min-w-0">
      <Select.Root
        items={options}
        value={value ?? null}
        onValueChange={onChange}
        modal={false}
      >
        <Select.Trigger
          aria-label={label}
          className="flex h-full min-h-11 w-full cursor-pointer items-center justify-between gap-1.5 rounded-lg border bg-background px-2.5 py-2 text-left text-sm leading-tight text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:gap-2 sm:px-3"
        >
          <Select.Value placeholder={placeholder} className="min-w-0 wrap-anywhere" />
          <ChevronDown
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground dark:text-white"
          />
        </Select.Trigger>

        {/* Mount the floating menu outside the layout so it can't widen the page. */}
        <Select.Portal>
          <Select.Positioner
            alignItemWithTrigger={false}
            positionMethod="fixed"
            sideOffset={4}
            collisionPadding={12}
            collisionAvoidance={{ side: "flip", align: "shift", fallbackAxisSide: "none" }}
            data-search-menu={searchId}
            className="z-9 w-[max(11rem,var(--anchor-width))] max-w-(--available-width)"
          >
            <Select.Popup
              className={`max-h-[min(15rem,var(--available-height))] overflow-y-auto overscroll-contain rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-lg ${scrollbarClasses}`}
            >
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="flex min-h-11 cursor-pointer items-center rounded-lg px-2 py-2 outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-selected:font-semibold sm:pointer-fine:min-h-8 sm:pointer-fine:py-1.5"
                >
                  <Select.ItemText className="min-w-0 wrap-anywhere">
                    {option.label}
                  </Select.ItemText>
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
