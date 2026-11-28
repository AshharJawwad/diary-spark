"use client";

import Image from "next/image";
import Link from "next/link";

export default function LogoLink({ width, height, className }) {
  function preventSaving(event) {
    event.preventDefault();
  }

  // Block the save menu and dragging on the logo link while allowing clicks and keyboard navigation.
  return (
    <Link
      href="/"
      className="block w-fit [-webkit-touch-callout:none]"
      draggable={false}
      onContextMenu={preventSaving}
      onDragStart={preventSaving}
    >
      <Image
        src="/images/Logo.png"
        alt="DiarySpark home"
        width={width}
        height={height}
        className={className}
        draggable={false}
      />
    </Link>
  );
}
