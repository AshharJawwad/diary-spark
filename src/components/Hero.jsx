"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { FEATURES, Features } from "./Features";

const SLIDE_DURATION_MS = 9000;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Give each slide a full turn, including when someone picks a card.
    const timer = window.setTimeout(() => {
      setActiveIndex((activeIndex + 1) % FEATURES.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  return (
    <section aria-label="Explore DiarySpark" className="mt-17.5 w-full px-3 pb-8 sm:px-6 md:mt-20">
      {/* Stack the slides so the tallest one sets a shared height at every screen size. */}
      <div id="hero-slide" aria-live="off" className="grid">
        {FEATURES.map(({ name, title, description, href, image, color, tint }, index) => (
          <div
            key={name}
            inert={index !== activeIndex}
            className={`relative col-start-1 row-start-1 grid min-h-88 overflow-hidden rounded-3xl border border-border bg-background lg:min-h-135 lg:grid-cols-2 lg:bg-transparent lg:bg-linear-to-br ${tint} to-background ${index === activeIndex ? "" : "invisible"}`}
          >
            {/* Keep more contrast behind the text and let the photo show through on the right. */}
            <div aria-hidden="true" className="absolute inset-0 z-1 bg-linear-to-r from-background/95 via-background/75 to-background/55 dark:from-background/90 dark:via-background/70 dark:to-background/60 lg:hidden" />
            <div className="relative z-2 min-w-0 self-center px-6 py-10 text-foreground sm:px-10 lg:px-16 lg:pt-12 lg:pb-20">
              <p className={`mb-3 text-sm font-semibold ${color}`}>{name}</p>
              <h1 className="max-w-xl font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              <p className="mt-4 max-w-md font-body text-base leading-relaxed sm:text-lg">{description}</p>
              <Link
                href={href}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Explore {name}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            {/* Let the photo fill the slide on mobile and the full-height right column on desktop. */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden lg:relative lg:rounded-l-3xl">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover blur-[1px] lg:blur-none"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Pull the cards up by half their height to straddle the hero edge. */}
      <div className="relative z-10 mx-auto -mt-12 hidden px-12 lg:block">
        <Features activeIndex={activeIndex} onSelect={setActiveIndex} />
      </div>
    </section>
  );
}
