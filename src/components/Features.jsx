import { Lightbulb, ScrollText, SquareText } from "lucide-react";

import blogsImage from "../../public/images/hero-blogs.jpg";
import triviaImage from "../../public/images/hero-trivia.jpg";
import questsImage from "../../public/images/hero-quests.jpg";
import communitiesImage from "../../public/images/hero-communities.jpg";

// The cards and hero slides share this list so their order stays in sync.
export const FEATURES = [
  {
    name: "Blogs",
    title: "Find something worth reading",
    description: "Get knowledge about what's happening in Tech, and more!",
    href: "/blog",
    image: blogsImage,
    Icon: SquareText,
    color: "text-blue-600 dark:text-blue-400",
    tint: "from-blue-500/20",
  },
  {
    name: "Trivias",
    title: "Put your knowledge to the test",
    description: "Test your knowledge with fun and engaging trivia questions!",
    href: "/trivia",
    image: triviaImage,
    Icon: Lightbulb,
    color: "text-amber-700 dark:text-amber-400",
    tint: "from-amber-500/20",
  },
  {
    name: "Quests",
    title: "Take on your next challenge",
    description: "Embark on exciting quests and challenges to test your skills!",
    href: "/quest",
    image: questsImage,
    Icon: ScrollText,
    color: "text-green-700 dark:text-green-400",
    tint: "from-green-500/20",
  },
  {
    name: "Communities",
    title: "Find people who share your interests",
    description: "Connect with like-minded individuals and participate in discussions!",
    href: "/hubb",
    image: communitiesImage,
    Icon: SquareText,
    color: "text-purple-700 dark:text-purple-400",
    tint: "from-purple-500/20",
  },
];

export function Features({ activeIndex, onSelect }) {
  return (
    <div role="group" aria-label="Choose a hero slide" className="mx-auto grid max-w-96 grid-cols-4 gap-2 sm:gap-3">
      {FEATURES.map(({ name, Icon, color }, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={name}
            type="button"
            aria-pressed={isActive}
            aria-controls="hero-slide"
            onClick={() => onSelect(index)}
            className={`relative flex h-20 min-w-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card px-1 text-center shadow-sm transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-reduce:transition-none sm:h-24 ${color} ${isActive ? "z-10 scale-105 ring-2 ring-current shadow-lg" : "hover:-translate-y-0.5"}`}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted sm:size-11">
              <Icon aria-hidden="true" className="size-5 sm:size-6" />
            </span>
            <span className="max-w-full font-display text-[10px] leading-tight font-semibold wrap-anywhere sm:text-xs">{name}</span>
          </button>
        );
      })}
    </div>
  );
}
