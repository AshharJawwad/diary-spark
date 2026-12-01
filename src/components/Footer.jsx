import LogoLink from "./LogoLink";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="mx-auto min-h-76 w-full bg-muted dark:bg-muted-foreground p-4 bottom-0">
      <div className="grid grid-cols-2 justify-around gap-x-4 border-b px-4 pt-8 pb-16 md:gap-x-8 lg:grid-cols-4 lg:gap-x-56 lg:px-12">
        <div className="flex flex-col space-y-1 md:ml-16">
          <LogoLink
            width={1152}
            height={96}
            className="h-auto w-6xl rounded-lg md:h-24"
          />
          <span className="text-lg font-base font-body">
            All the logos are the &copy; Copyrigth of the DiarySpark
          </span>
        </div>
        <div className="mb-6 flex flex-col gap-y-1.5 lg:space-x-36">
          <h5 className="text-xl font-bold font-display">Main</h5>
          <Link href="/blog" className="text-lg font-medium font-body">
            Blog
          </Link>
          <Link href="/trivia" className="text-lg font-medium font-body">
            Trivia
          </Link>
          <Link href="/quest" className="text-lg font-medium font-body">
            Quest
          </Link>
          <Link href="/hubb" className="text-lg font-medium font-body">
            Hubb
          </Link>
        </div>
        <div className="mb-6 flex flex-col gap-y-1.5 lg:space-x-36">
          <h5 className="text-xl font-bold font-display">Legal</h5>
          <Link href="/privacy" className="text-lg font-medium font-body">
            Privacy
          </Link>
          <Link href="/terms" className="text-lg font-medium font-body">
            Terms
          </Link>
          <Link href="/cookies" className="text-lg font-medium font-body">
            Cookies
          </Link>
        </div>
        <div className="mb-6 flex flex-col gap-y-1.5 lg:space-x-36">
          <h5 className="text-xl font-bold font-display">Company</h5>
          <Link href="/about" className="text-lg font-medium font-body">
            About
          </Link>
          <Link href="/contact" className="text-lg font-medium font-body">
            Contact
          </Link>
          <Link href="/careers" className="text-lg font-medium font-body">
            Careers
          </Link>
        </div>
      </div>
      <div className="w-full h-5 p-4 justify-center items-center text-center text-sm">
        &copy; 2026 DiarySpark. All rights reserved.
      </div>
    </footer>
  );
}
