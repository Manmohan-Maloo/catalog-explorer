"use client";

import { type InputHTMLAttributes, forwardRef, useRef } from "react";

interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  onClear?: () => void;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ className = "", onClear, value, onChange, ...rest }, ref) => {
    const innerRef = useRef<HTMLInputElement>(null);
    const resolvedRef = (ref as React.RefObject<HTMLInputElement>) ?? innerRef;
    const hasValue = Boolean(value ?? rest.defaultValue);

    return (
      <div className={`relative flex items-center ${className}`}>
        <svg
          className="pointer-events-none absolute left-3 size-4 shrink-0 text-muted"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
        </svg>

        <input
          ref={resolvedRef}
          type="search"
          value={value}
          onChange={onChange}
          className={[
            "h-9 w-full rounded-lg border border-border bg-background",
            "pl-9 pr-8 text-sm text-foreground placeholder:text-muted",
            "focus:outline-none focus:ring-2 focus:ring-ring",
            "[&::-webkit-search-cancel-button]:hidden",
          ].join(" ")}
          {...rest}
        />

        {hasValue && onClear && (
          <button
            type="button"
            onClick={() => {
              onClear();
              resolvedRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-2 flex size-5 items-center justify-center rounded-full text-muted hover:text-foreground"
          >
            <svg
              className="size-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    );
  }
);

SearchBar.displayName = "SearchBar";
