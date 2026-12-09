"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CTGWordmark from "./CTGWordmark";
import { useSchoolBrandAccent } from "./SchoolBrandAccent";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/schools", label: "Schools" },
  { href: "/rivalries", label: "Rivalries" },
  { href: "/experiences", label: "Experiences" },
  { href: "/around-campus", label: "Around Campus" },
  { href: "/conferences", label: "Conferences" },
  { href: "/pledge", label: "The Pledge" },
  { href: "/contribute", label: "Contribute" },
  { href: "/about", label: "About" },
];

function currentSchoolSlug(pathname: string): string | null {
  const parts = pathname.split("/").filter(Boolean);
  // Show school colors only on a school's profile or its colors history.
  if (
    parts[0] !== "schools" ||
    !parts[1] ||
    (parts.length !== 2 && !(parts.length === 3 && parts[2] === "colors"))
  ) {
    return null;
  }
  return parts[1];
}

export default function Navbar() {
  const pathname = usePathname();
  const accent = useSchoolBrandAccent();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const schoolSlug = currentSchoolSlug(pathname);
  const schoolAccent = accent?.slug === schoolSlug ? accent : null;
  const primary = schoolAccent?.primary;
  const secondary = schoolAccent?.secondary;

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  return (
    <nav ref={navRef} className="site-nav" aria-label="Primary navigation">
      <div className="site-nav__inner">
        <Link
          className="site-nav__brand"
          href="/"
          aria-label="Celebrate The Game — Home"
          onClick={() => setIsMenuOpen(false)}
        >
          <CTGWordmark
            className="site-nav__wordmark"
            primaryAccent={primary}
            secondaryAccent={secondary}
          />
        </Link>

        <button
          ref={menuButtonRef}
          className="site-nav__toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="site-nav__toggle-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Menu
        </button>

        <div
          className="site-nav__links"
          id="primary-navigation"
          data-open={isMenuOpen}
        >
          {navigationLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={
                pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))
                  ? "page"
                  : undefined
              }
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="site-nav__accent-rail" aria-hidden="true">
        {primary && secondary ? (
          <>
            <span style={{ backgroundColor: primary }} />
            <span style={{ backgroundColor: secondary }} />
          </>
        ) : (
          <span className="site-nav__accent-rail-neutral" />
        )}
      </div>
    </nav>
  );
}
