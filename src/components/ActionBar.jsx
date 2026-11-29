import React from "react";
import { ModeToggle } from "./ui/ModeBtn";
import { QuickSettings } from "./ui/QuickSettings";
import { InfoBtn } from "./ui/InfoBtn";

export default function ActionBar() {
  return (
    <div className="pointer-events-none absolute hidden lg:flex w-full h-full items-center">
      <div className="pointer-events-auto fixed flex flex-col gap-1.5 w-10 px-1 py-1 rounded-full min-h-29 shadow dark:shadow-xs dark:shadow-primary right-3 bg-background z-20">
        <InfoBtn showTooltip className="rounded-full cursor-pointer" />
        <ModeToggle showTooltip className="rounded-full cursor-pointer" />
        <QuickSettings
          showTooltip
          variant="outline"
          className="rounded-full cursor-pointer text-gray-500"
        />
      </div>
    </div>
  );
}
