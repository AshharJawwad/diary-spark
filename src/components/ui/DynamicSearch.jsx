"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import DropDownBtn from "./DropDownBtn";

const CONTENT_TYPES = ["All", "Blog", "Trivia"];
const CATEGORIES = [
  "All",
  "Health & Fitness",
  "Lifestyle",
  "Technology",
  "Travel Diary",
  "History",
  "Science",
  "Sports",
  "Nature & Environment",
];

const TYPE_OPTIONS = CONTENT_TYPES.map((type) => ({
  value: type,
  label: type === "All" ? "All" : type,
}));

const CATEGORY_OPTIONS = CATEGORIES.map((category) => ({
  value: category,
  label: category === "All" ? "All" : category,
}));

export default function DynamicSearch() {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [open, setOpen] = useState(false);
  const [response, setResponse] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const containerRef = useRef(null);

  const searchText = query.trim();
  const params = new URLSearchParams();
  if (searchText) params.set("q", searchText);
  if (selectedType !== "All") params.set("type", selectedType);
  if (selectedCategory !== "All") params.set("category", selectedCategory);
  const searchParams = params.toString();

  const showingRecommendations = searchParams === "";
  const cachedResults = showingRecommendations ? recommendations : null;
  // Keep results tied to the filters that produced them.
  const currentResponse = response?.searchParams === searchParams ? response : null;
  const results = cachedResults ?? currentResponse?.results ?? [];
  const error = currentResponse?.error;
  const loading = cachedResults === null && currentResponse === null;

  useEffect(() => {
    if (!open) return;

    function closeWhenClickingOutside(event) {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener("pointerdown", closeWhenClickingOutside);
    return () => document.removeEventListener("pointerdown", closeWhenClickingOutside);
  }, [open]);

  useEffect(() => {
    if (!open || cachedResults !== null) return;

    const controller = new AbortController();

    async function fetchResults() {
      try {
        const result = await fetch("/api/search?" + searchParams, {
          signal: controller.signal,
        });
        const data = await result.json();

        if (!result.ok) throw new Error(data.error || "Search is temporarily unavailable.");
        if (!Array.isArray(data.results)) throw new Error("Search returned an unexpected response.");
        if (controller.signal.aborted) return;

        setResponse({ searchParams, results: data.results });
        if (showingRecommendations) setRecommendations(data.results);
      } catch (error) {
        if (!controller.signal.aborted) {
          setResponse({ searchParams, error: error.message });
        }
      }
    }

    // Wait for a pause in typing and cancel any request whose filters changed.
    const timeoutId = setTimeout(fetchResults, searchText ? 300 : 0);
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [cachedResults, open, searchParams, searchText, showingRecommendations]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-2xl"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div
        className="flex flex-col gap-2 rounded-lg border border-input bg-background p-2 shadow-sm sm:flex-row sm:items-center"
        onFocus={() => setOpen(true)}
      >
        <input
          type="search"
          aria-label="Search blogs and trivia"
          maxLength={100}
          value={query}
          onClick={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          placeholder="Search blogs and trivia"
          className="min-w-0 flex-1 rounded-md px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        />

        {/* Dynamic Filters */}
        <div className="flex gap-2 sm:w-72">
          <DropDownBtn
            label="Content type"
            options={TYPE_OPTIONS}
            value={selectedType}
            onChange={(type) => {
              setSelectedType(type);
              setOpen(true);
            }}
          />
          <DropDownBtn
            label="Category"
            hideScrollbar
            options={CATEGORY_OPTIONS}
            value={selectedCategory}
            onChange={(category) => {
              setSelectedCategory(category);
              setOpen(true);
            }}
          />
        </div>
      </div>

      {/* Dropdown Panel */}
      {open && (
        <section
          aria-label="Search results"
          className="absolute inset-x-0 top-full z-10 mt-2 max-h-80 overflow-y-auto rounded-lg bg-popover p-3 text-popover-foreground shadow-lg"
        >
          <div role="status" className="text-sm text-muted-foreground">
            {loading && "Searching..."}
            {error && error}
            {!loading && !error && results.length === 0 &&
              (showingRecommendations ? "No recommendations yet." : "No matching results.")}
          </div>
          {results.length > 0 && (
            <>
              <h2 className="px-2 pb-1 text-sm font-semibold">
                {showingRecommendations ? "Recent posts" : "Search results"}
              </h2>
              <ul>
                {results.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-md p-2 hover:bg-accent focus-visible:bg-accent"
                    >
                      <span className="block font-medium">{item.title}</span>
                      {item.summary && (
                        <span className="block text-sm text-muted-foreground">{item.summary}</span>
                      )}
                      <span className="text-xs text-muted-foreground">{item.category}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </div>
  );
}
