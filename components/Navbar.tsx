"use client";

import Link from "next/link";
import { useBucketList } from "@/components/bucket-list/store";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CTGWordmark from "./CTGWordmark";
import { useSchoolBrandAccent } from "./SchoolBrandAccent";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/schools", label: "Schools" },
  { href: "/know-your-opponent", label: "Know Your Opponent" },
  { href: "/rivalries", label: "Rivalries" },
  { href: "/experiences", label: "Experiences" },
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
  const hasBucketList = useBucketList().length > 0;
  const [experiencesOpen, setExperiencesOpen] = useState(false);
  const experiencesRef = useRef<HTMLDivElement>(null);
  const experiencesButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const schoolSlug = currentSchoolSlug(pathname);
  const schoolAccent = accent?.slug === schoolSlug ? accent : null;
  const primary = schoolAccent?.primary;
  const secondary = schoolAccent?.secondary;

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  function closeNavigation() {
    setIsMenuOpen(false);
    setExperiencesOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen && !experiencesOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (experiencesOpen) {
          setExperiencesOpen(false);
          experiencesButtonRef.current?.focus();
        } else {
          setIsMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (!experiencesRef.current?.contains(event.target)) setExperiencesOpen(false);
      if (!navRef.current?.contains(event.target)) setIsMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen, experiencesOpen]);

  return (
    <nav ref={navRef} className="site-nav" aria-label="Primary navigation">
      <div className="site-nav__inner">
        <Link
          className="site-nav__brand"
          href="/"
          aria-label="Celebrate The Game — Home"
          onClick={closeNavigation}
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
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
            setExperiencesOpen(false);
          }}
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
          {navigationLinks.map(({ href, label }) => href === "/experiences" ? (
            <div key={href} ref={experiencesRef} className="site-nav__experiences">
              <button
                ref={experiencesButtonRef}
                type="button"
                className="site-nav__disclosure"
                aria-expanded={experiencesOpen}
                aria-controls="experiences-navigation"
                data-active={isActive("/experiences") || isActive("/around-campus")}
                onClick={() => setExperiencesOpen(!experiencesOpen)}
              >
                Experiences <span aria-hidden="true">▾</span>
              </button>
              <div id="experiences-navigation" className="site-nav__subnav" hidden={!experiencesOpen}>
                <Link href="/experiences" aria-current={isActive("/experiences") ? "page" : undefined} onClick={closeNavigation}>
                  On Campus
                </Link>
                <Link href="/around-campus" aria-current={isActive("/around-campus") ? "page" : undefined} onClick={closeNavigation}>
                  Off Campus
                </Link>
              </div>
            </div>
          ) : (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              onClick={closeNavigation}
            >
              {label}
            </Link>
          ))}
          {hasBucketList && <Link href="/bucket-list" aria-current={isActive("/bucket-list") ? "page" : undefined} onClick={closeNavigation}>My Bucket List</Link>}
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
