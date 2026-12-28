"use client";

import { Modal } from "@mantine/core";
import clsx from "clsx";
import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { searchEntries } from "@/data/search";
import { createSearch } from "@/lib/search";

const search = createSearch(searchEntries);

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const results = useMemo(() => search(query), [query]);
  const optionId = (i: number) => `${id}-option-${i}`;
  const hasQuery = query.trim() !== "";

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // Enter and arrows may belong to an input method (e.g. a Bangla keyboard)
    if (results.length === 0 || event.nativeEvent.isComposing) return;
    const option = (i: number) => listRef.current?.children[i] as HTMLElement | undefined;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = (active + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
      setActive(next);
      option(next)?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter") {
      event.preventDefault();
      option(active)?.click();
    }
  };

  return (
    <>
      <div className="flex items-center gap-3 border-b border-border px-5">
        <i className="fa-solid fa-magnifying-glass text-primary" aria-hidden="true" />
        <input
          data-autofocus
          type="text"
          role="combobox"
          aria-label="Search the site"
          aria-autocomplete="list"
          aria-expanded={results.length > 0}
          aria-controls={`${id}-results`}
          aria-activedescendant={results.length > 0 ? optionId(active) : undefined}
          autoComplete="off"
          enterKeyHint="go"
          placeholder="Search packages, services, branches..."
          value={query}
          onChange={(event) => {
            setQuery(event.currentTarget.value);
            setActive(0);
            listRef.current?.scrollTo?.({ top: 0 });
          }}
          onKeyDown={onKeyDown}
          className="min-w-0 grow bg-transparent py-5 text-[16px] text-heading outline-none placeholder:text-body"
        />
        <button type="button" aria-label="Close search" onClick={onClose} className="p-2 text-[18px] text-body hover:text-primary">
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </div>

      <p role="status" className={clsx("mb-0 px-5 py-4 text-[14px]", results.length > 0 && "sr-only")}>
        {!hasQuery && "Type to search the whole site."}
        {hasQuery && results.length === 0 && `No results for “${query.trim()}”.`}
        {results.length > 0 && `${results.length} ${results.length === 1 ? "result" : "results"}`}
      </p>

      <div
        ref={listRef}
        id={`${id}-results`}
        role="listbox"
        aria-label="Search results"
        className={clsx("max-h-[60vh] overflow-y-auto", results.length > 0 && "p-2")}
      >
        {results.map((entry, i) => (
          <a
            key={`${entry.category}-${entry.title}-${entry.href}`}
            id={optionId(i)}
            role="option"
            aria-selected={i === active}
            tabIndex={-1}
            href={entry.href}
            target={entry.external ? "_blank" : undefined}
            rel={entry.external ? "noopener noreferrer" : undefined}
            onClick={onClose}
            onMouseMove={() => setActive(i)}
            className={clsx("block rounded-[8px] px-3 py-[10px]", i === active && "bg-[#e8f5eb]")}
          >
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-medium text-heading">
                {entry.title}
                {entry.external && (
                  <i className="fa-solid fa-arrow-up-right-from-square ml-2 text-[11px] text-body" aria-hidden="true" />
                )}
              </span>
              <span className="shrink-0 text-[12px] text-primary">{entry.category}</span>
            </span>
            {entry.description && <span className="block truncate text-[14px] text-body">{entry.description}</span>}
          </a>
        ))}
      </div>
    </>
  );
}

/** Site-wide search. The header loads it on first use, so the search data stays out of the initial page load. */
export function SearchDialog({ opened, onClose }: { opened: boolean; onClose: () => void }) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      size={640}
      yOffset="10vh"
      aria-label="Site search"
      classNames={{ content: "rounded-2xl!", body: "p-0" }}
    >
      <SearchPanel onClose={onClose} />
    </Modal>
  );
}
