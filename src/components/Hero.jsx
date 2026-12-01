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
    <section aria-label="Explore DiarySpark" className="mt-15 w-full px-3 pb-8 sm:px-6 md:mt-20">
      {/* Stack the slides so the tallest one sets a shared height at every screen size. */}
      <div id="hero-slide" aria-live="off" className="grid">
        {FEATURES.map(({ name, title, description, href, image, color, tint }, index) => (
          <div
            key={name}
            inert={index !== activeIndex}
            className={`col-start-1 row-start-1 grid overflow-hidden rounded-3xl border border-border bg-linear-to-br ${tint} to-background sm:grid-cols-2 ${index === activeIndex ? "" : "invisible"}`}
          >
            <div className="self-center px-5 py-10 sm:px-10 sm:pt-12 sm:pb-20 lg:px-16">
              <p className={`mb-3 text-sm font-semibold ${color}`}>{name}</p>
              <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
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

            {/* Give the photo the full width of its column and preserve its proportions. */}
            <Image
              src={image}
              alt=""
              sizes="(min-width: 640px) 50vw, 100vw"
              className="h-full w-full min-w-0 self-center rounded-l-3xl"
            />
          </div>
        ))}
      </div>

      {/* Pull the cards up by half their height to straddle the hero edge. */}
      <div className="relative mx-auto -mt-10 px-1 sm:-mt-12 sm:px-6 lg:px-12">
        <Features activeIndex={activeIndex} onSelect={setActiveIndex} />
      </div>
    </section>
  );
}
