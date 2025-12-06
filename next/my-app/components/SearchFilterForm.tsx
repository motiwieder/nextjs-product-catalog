"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useCallback, useTransition, useRef, useEffect } from "react";
import styles from "./SearchFilterForm.module.css";

interface SearchFilterFormProps {
  categories: string[];
}

const PRODUCTS_ROUTE = "/products";
const DEBOUNCE_MS = 400;

const formatCategory = (cat: string) =>
  cat
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

export default function SearchFilterForm({
  categories,
}: SearchFilterFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // Derive from URL - single source of truth
  const urlSearch = searchParams.get("search") || "";
  const urlCategoryRaw = searchParams.get("category") || "";

  // Validate category against allowed values
  const urlCategory = categories.includes(urlCategoryRaw) ? urlCategoryRaw : "";

  // Only use local state for draft search input (to allow typing without immediate URL updates)
  const [draftSearch, setDraftSearch] = useState(urlSearch);

  // Ref for debouncing
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync draft search when URL changes externally (browser back/forward)
  // This is safe because we only sync the draft, not using it to control navigation
  useEffect(() => {
    setDraftSearch(urlSearch);
  }, [urlSearch]);

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const navigateWithParams = useCallback(
    (searchValue: string, categoryValue: string) => {
      const params = new URLSearchParams();
      const trimmedSearch = searchValue.trim();

      // Sanitize inputs
      if (trimmedSearch && trimmedSearch.length <= 100) {
        params.set("search", trimmedSearch);
      }
      // Only add category if it's valid
      if (categoryValue && categories.includes(categoryValue)) {
        params.set("category", categoryValue);
      }

      const queryString = params.toString();
      const targetUrl = queryString
        ? `${PRODUCTS_ROUTE}?${queryString}`
        : PRODUCTS_ROUTE;

      startTransition(() => {
        try {
          router.push(targetUrl);
        } catch (error) {
          console.error("Navigation failed:", error);
        }
      });
    },
    [router, categories]
  );

  const debouncedNavigate = useCallback(
    (searchValue: string, categoryValue: string) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      debounceRef.current = setTimeout(() => {
        navigateWithParams(searchValue, categoryValue);
      }, DEBOUNCE_MS);
    },
    [navigateWithParams]
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearch = e.target.value;
    setDraftSearch(newSearch);
    debouncedNavigate(newSearch, urlCategory);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCategory = e.target.value;
    // Validate before navigation
    if (newCategory !== "" && !categories.includes(newCategory)) {
      return;
    }
    debouncedNavigate(draftSearch, newCategory);
  };

  const handleClear = () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setDraftSearch("");
    startTransition(() => {
      try {
        router.push(PRODUCTS_ROUTE);
      } catch (error) {
        console.error("Navigation failed:", error);
      }
    });
  };

  const hasFilters = draftSearch || urlCategory;

  return (
    <div className={styles.form} role="search">
      {/* Loading overlay */}
      {isPending && (
        <div className={styles.loadingOverlay}>
          <div className={styles.spinner} aria-label="Loading results"></div>
        </div>
      )}

      <div className={styles.searchWrapper}>
        <label htmlFor="search-input" className="sr-only">
          Search products
        </label>
        <div className={styles.inputContainer}>
          <input
            id="search-input"
            type="text"
            value={draftSearch}
            onChange={handleSearchChange}
            placeholder="Search products..."
            className={styles.searchInput}
            maxLength={100}
            aria-label="Search products"
            aria-busy={isPending}
          />
          {isPending && (
            <div className={styles.inputSpinner} aria-hidden="true">
              <span className={styles.spinnerSmall}></span>
            </div>
          )}
        </div>
      </div>

      <div className={styles.filters}>
        <label htmlFor="category-select" className="sr-only">
          Filter by category
        </label>
        <div className={styles.selectContainer}>
          <select
            id="category-select"
            value={urlCategory}
            onChange={handleCategoryChange}
            className={styles.select}
            aria-label="Filter by category"
            aria-busy={isPending}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {formatCategory(cat)}
              </option>
            ))}
          </select>
          {isPending && (
            <div className={styles.selectSpinner} aria-hidden="true">
              <span className={styles.spinnerSmall}></span>
            </div>
          )}
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={handleClear}
            className={styles.clearButton}
            disabled={isPending}
            aria-label="Clear all filters"
          >
            {isPending ? "Clearing..." : "Clear Filters"}
          </button>
        )}
      </div>
    </div>
  );
}
