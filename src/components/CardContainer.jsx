import React from "react";
import { Button } from "./ui/button";
import { ChevronRight } from "lucide-react";
import { BlogCard } from "./ui/BlogCard";
import Link from "next/link";

export const CardContainer = () => {
  return (
    <div className="w-full items-center">
      {/* Blog Section */}
      <div className="flex flex-col w-full min-h-96 p-5 mt-5 max-w-7xl mx-auto rounded-lg bg-muted dark:bg-muted-foreground mb-5">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-extrabold font-display">Blogs</h3>

          {/* Base UI's render prop gives the link button styling without nesting interactive elements. */}
          <Button
            nativeButton={false}
            render={<Link href="/blog" />}
            aria-label="View all blogs"
            variant="ghost"
            className="w-8 h-8 rounded-full cursor-pointer"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>

        {/* Blog Cards area */}
        <div className="grid grid-cols-1 grid-rows-4 md:grid-cols-4 md:grid-rows-2 mt-3 p-3 place-items-center md:gap-3">
          <BlogCard />
          <BlogCard />
          <BlogCard />
          <BlogCard />
          <BlogCard />
        </div>
      </div>

      {/* Trivia Section */}
      <div className="flex flex-col w-full min-h-96 p-5 mt-5 max-w-7xl mx-auto rounded-lg bg-muted dark:bg-muted-foreground mb-5">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-extrabold font-display">Trivias</h3>

          <Button
            nativeButton={false}
            render={<Link href="/trivia" />}
            aria-label="View all trivias"
            variant="ghost"
            className={`w-8 h-8 rounded-full cursor-pointer`}
          >
            <ChevronRight />
          </Button>
        </div>

        {/* Trivia Cards area */}
        <div className="grid grid-cols-1 md:grid-cols-4 mt-3 p-3 place-items-center gap-3"></div>
      </div>

      {/* Quest Section */}
      <div className="flex flex-col w-full min-h-96 p-5 mt-5 max-w-7xl mx-auto rounded-lg bg-muted dark:bg-muted-foreground mb-5">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-extrabold font-display">Quests</h3>

          <Button
            nativeButton={false}
            render={<Link href="/quest" />}
            aria-label="View all quests"
            variant="ghost"
            className={`w-8 h-8 rounded-full cursor-pointer`}
          >
            <ChevronRight />
          </Button>
        </div>

        {/* Quest Cards area */}
        <div className="grid grid-cols-1 md:grid-cols-4 mt-3 p-3 place-items-center gap-3"></div>
      </div>
    </div>
  );
};
