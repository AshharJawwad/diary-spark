"use client";

import { useEffect, useId, useRef, useState } from "react";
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
  label: type === "All" ? "All Types" : type,
}));

const CATEGORY_OPTIONS = CATEGORIES.map((category) => ({
  value: category,
  label: category === "All" ? "All Categories" : category,
}));

function isInsideSearch(target, container, searchId) {
  if (!(target instanceof Element)) return false;
  return container?.contains(target) ||
    target.closest("[data-search-menu]")?.dataset.searchMenu === searchId;
}

export default function DynamicSearch() {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [open, setOpen] = useState(false);
  const [response, setResponse] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  const searchText = query.trim();
  const params = new URLSearchParams();
  if (searchText) params.set("q", searchText);
  if (selectedType !== "All") params.set("type", selectedType);
  if (selectedCategory !== "All") params.set("category", selectedCategory);
  const searchParams = params.toString();

  const showingRecommendations = searchParams === "";
  const cachedResults = showingRecommendations ? recommendations : null;
  // Keep results tied to the filters that produced them.
  const currentResponse =
    response?.searchParams === searchParams ? response : null;
  const results = cachedResults ?? currentResponse?.results ?? [];
  const error = currentResponse?.error;
  const loading = cachedResults === null && currentResponse === null;

  useEffect(() => {
    if (!open) return;

    function closeWhenClickingOutside(event) {
      if (!isInsideSearch(event.target, containerRef.current, searchId)) setOpen(false);
    }

    document.addEventListener("pointerdown", closeWhenClickingOutside);
    return () =>
      document.removeEventListener("pointerdown", closeWhenClickingOutside);
  }, [open, searchId]);

  useEffect(() => {
    if (!open || cachedResults !== null) return;

    const controller = new AbortController();

    async function fetchResults() {
      try {
        const result = await fetch("/api/search?" + searchParams, {
          signal: controller.signal,
        });
        // Proxies and server errors can return a page instead of search JSON.
        const data = await result.json().catch(() => null);

        if (!result.ok)
          throw new Error(typeof data?.error === "string" && data.error
            ? data.error
            : "Search is temporarily unavailable.");
        if (!Array.isArray(data?.results))
          throw new Error("Search returned an unexpected response.");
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
  }, [cachedResults, open, retryCount, searchParams, searchText, showingRecommendations]);

  function retrySearch() {
    inputRef.current?.focus();
    setResponse(null);
    setRetryCount((count) => count + 1);
  }

  return (
    <div
      ref={containerRef}
      className="relative z-5 mx-auto w-[calc(100%-1.5rem)] max-w-2xl"
      onBlur={(event) => {
        // Tapping or scrolling a non-focusable part of the results can leave focus empty.
        if (
          event.relatedTarget &&
          !isInsideSearch(event.relatedTarget, event.currentTarget, searchId)
        ) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented) {
          // Keep keyboard focus somewhere useful when the results are removed.
          if (resultsRef.current?.contains(event.target)) inputRef.current?.focus();
          setOpen(false);
        }
      }}
    >
      <div
        className="flex flex-col gap-2 rounded-lg border border-input bg-background p-2 shadow-sm sm:flex-row sm:items-center"
      >
        <input
          ref={inputRef}
          type="search"
          aria-label="Search blogs and trivia"
          maxLength={100}
          value={query}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          placeholder="Search blogs and trivia"
          className="min-h-11 w-full min-w-0 rounded-md px-3 py-2 text-base text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:flex-1 sm:text-sm"
        />

        {/* Dynamic Filters */}
        <div className="grid grid-cols-2 gap-2 sm:w-80 sm:shrink-0">
          <DropDownBtn
            label="Content type"
            searchId={searchId}
            options={TYPE_OPTIONS}
            value={selectedType}
            onChange={(type) => {
              setSelectedType(type);
              setOpen(true);
            }}
          />
          <DropDownBtn
            label="Category"
            searchId={searchId}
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

      {/* Anchor results below the search bar so filter changes don't move the page. */}
      {open && (
        <section
          ref={resultsRef}
          aria-label="Search results"
          className="absolute inset-x-0 top-full z-10 mt-2 max-h-[min(20rem,45dvh)] overflow-y-auto overscroll-contain rounded-lg bg-popover p-3 text-popover-foreground shadow-lg"
        >
          <div role="status" className="text-sm text-muted-foreground">
            {loading && "Searching..."}
            {error && error}
            {!loading &&
              !error &&
              results.length === 0 &&
              (showingRecommendations
                ? "No recommendations yet."
                : "No matching results.")}
          </div>
          {error && (
            <button
              type="button"
              onClick={retrySearch}
              className="mt-1 min-h-11 cursor-pointer rounded-md px-2 text-sm font-semibold text-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
            >
              Retry search
            </button>
          )}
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
                      className="block min-h-11 rounded-md p-2 wrap-anywhere hover:bg-accent focus-visible:bg-accent"
                    >
                      <span className="block font-medium">{item.title}</span>
                      {item.summary && (
                        <span className="block text-sm text-muted-foreground">
                          {item.summary}
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {item.category}
                      </span>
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
