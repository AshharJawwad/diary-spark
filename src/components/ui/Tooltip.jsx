export default function Tooltip({ text, children }) {
  if (!text) return children;

  return (
    <span className="group/tooltip relative inline-flex items-center">
      {children}

      {/* Tooltip Box */}
      <span
        role="tooltip"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-full z-10 mr-2 -translate-y-1/2 whitespace-nowrap rounded bg-popover px-2.5 py-1 text-xs font-medium font-body text-popover-foreground opacity-0 shadow-md transition-opacity duration-200 group-hover/tooltip:opacity-100 group-has-focus-visible/tooltip:opacity-100"
      >
        {text}

        {/* Tooltip Arrow */}
        <span className="absolute top-1/2 left-full -translate-y-1/2 border-y-[7px] border-l-[7px] border-y-transparent border-l-popover shadow-md" />
      </span>
    </span>
  );
}
