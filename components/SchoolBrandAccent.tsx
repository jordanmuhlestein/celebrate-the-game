"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type SchoolBrandAccent = {
  slug: string;
  primary: string | null;
  secondary: string | null;
};

type SchoolBrandAccentContextValue = {
  accent: SchoolBrandAccent | null;
  publishAccent: (accent: SchoolBrandAccent) => void;
};

const SchoolBrandAccentContext =
  createContext<SchoolBrandAccentContextValue | null>(null);

// Only verified CSS hex values can affect the site-wide wordmark.
function safeHex(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(trimmed)
    ? trimmed.toUpperCase()
    : null;
}

export function SchoolBrandAccentProvider({ children }: { children: ReactNode }) {
  const [accent, setAccent] = useState<SchoolBrandAccent | null>(null);

  const publishAccent = useCallback((next: SchoolBrandAccent) => {
    const safe: SchoolBrandAccent = {
      slug: next.slug,
      primary: safeHex(next.primary),
      secondary: safeHex(next.secondary),
    };

    setAccent((current) =>
      current?.slug === safe.slug &&
      current.primary === safe.primary &&
      current.secondary === safe.secondary
        ? current
        : safe,
    );
  }, []);

  const value = useMemo(
    () => ({ accent, publishAccent }),
    [accent, publishAccent],
  );

  return (
    <SchoolBrandAccentContext.Provider value={value}>
      {children}
    </SchoolBrandAccentContext.Provider>
  );
}

export function useSchoolBrandAccent() {
  const context = useContext(SchoolBrandAccentContext);
  if (!context) {
    throw new Error("School brand accent requires SchoolBrandAccentProvider");
  }
  return context.accent;
}

// The page already has the school data. Publishing it here avoids another
// browser request to Supabase just to recolor the navbar pennants.
export function SchoolAccentSync({
  slug,
  primary,
  secondary,
}: {
  slug: string;
  primary?: string | null;
  secondary?: string | null;
}) {
  const context = useContext(SchoolBrandAccentContext);
  if (!context) {
    throw new Error("SchoolAccentSync requires SchoolBrandAccentProvider");
  }
  const { publishAccent } = context;

  useEffect(() => {
    publishAccent({ slug, primary: primary ?? null, secondary: secondary ?? null });
  }, [slug, primary, secondary, publishAccent]);

  return null;
}
