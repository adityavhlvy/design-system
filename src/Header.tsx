import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { PiListBold, PiMagnifyingGlassBold, PiMoonBold, PiSunBold, PiXBold } from "react-icons/pi";
import clsx from "clsx";
import { LogoMark } from "./LogoMark";
import { NAV, type NavItem } from "./nav";
import { useTheme } from "./theme";
import { ease } from "./motion";
import { iconButtonClass } from "./controls";
import { wrap } from "./wrap";
import { lockScroll } from "./scrollLock";

export interface ShellLinkProps {
  to: string;
  className: string;
  children: ReactNode;
  onClick?: () => void;
  "aria-label"?: string;
  "aria-current"?: "page";
}

export type RenderLink = (props: ShellLinkProps) => ReactNode;

export interface HeaderProps {
  activePath: string;
  onSearch: () => void;
  renderLink: RenderLink;
  /** Wordmark next to the logo. */
  brand?: string;
  /** The one primary action. Pass null to hide it. It is left out of the top nav. */
  cta?: NavItem | null;
  nav?: NavItem[];
  /**
   * Quiet status after the wordmark, for pages that want to say where the
   * reader is (a section name, a step count). Purely presentational.
   */
  status?: ReactNode;
}

const DEFAULT_CTA: NavItem = { to: "/hire", label: "Hire me" };
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const isActive = (path: string, to: string) =>
  to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);

const detectMac = () => {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /mac|iphone|ipad/i.test(nav.userAgentData?.platform || nav.userAgent);
};

export function Header({
  activePath,
  onSearch,
  renderLink,
  brand = "adityavhlvy",
  cta = DEFAULT_CTA,
  nav = NAV,
  status,
}: HeaderProps) {
  const { theme, toggle } = useTheme();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Read after mount so server and client render the same first frame.
  const [isMac, setIsMac] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const top = cta ? nav.filter((item) => item.to !== cta.to) : nav;

  // Slide away while reading down, come back the moment the reader scrolls up.
  // Never hide while keyboard focus sits inside the header.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const focusInside = headerRef.current?.contains(document.activeElement) ?? false;
    setHidden(y > prev && y > 240 && !focusInside);
    setScrolled(y > 8);
  });

  useEffect(() => setIsMac(detectMac()), []);
  useEffect(() => setMenuOpen(false), [activePath]);

  useEffect(() => {
    if (!menuOpen) return;
    // Keep Tab inside the open menu and the header bar above it.
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") return setMenuOpen(false);
      if (event.key !== "Tab") return;
      const items = [headerRef.current, menuRef.current].flatMap((root) =>
        root ? Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null) : [],
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const unlock = lockScroll();
    const button = menuButtonRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      unlock();
      // The menu unmounts, so focus would fall to <body>. Send it back.
      if (!document.activeElement || document.activeElement === document.body || menuRef.current?.contains(document.activeElement)) {
        button?.focus();
      }
    };
  }, [menuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        ref={headerRef}
        animate={{ y: hidden && !menuOpen ? "-100%" : 0 }}
        transition={{ duration: 0.45, ease }}
        onFocus={() => setHidden(false)}
        className={clsx(
          "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
          menuOpen
            ? "border-transparent bg-paper"
            : scrolled
              ? "border-line bg-paper/80 backdrop-blur-md"
              : "border-transparent bg-transparent",
        )}
      >
        <div className={`${wrap} flex h-16 items-center gap-6`}>
          {renderLink({
            to: "/",
            // gap-3, not gap-2.5: the mark's clear space is H/φ² = 11.3 px at
            // w-12, so a 10 px gap puts the word inside the exclusion zone.
            className: "group mr-auto flex items-center gap-3",
            "aria-label": `${brand}, home`,
            children: (
              <>
                <LogoMark className="w-12" />
                <span className="text-[15px] font-semibold tracking-tight [font-variation-settings:'wdth'_112]">
                  {brand}
                </span>
                {status && (
                  <span aria-hidden="true" className="hidden items-center gap-2 font-mono text-xs text-mute md:flex">
                    <span className="text-line">/</span>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={String(status)}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="whitespace-nowrap"
                      >
                        {status}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                )}
              </>
            ),
          })}

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {top.map((item) => {
                const active = isActive(activePath, item.to);
                return (
                  <li key={item.to}>
                    {renderLink({
                      to: item.to,
                      className: "relative block px-3 py-2 text-sm",
                      "aria-current": active ? "page" : undefined,
                      children: (
                        <>
                          <span className={clsx("transition-colors", active ? "text-ink" : "text-mute hover:text-ink")}>
                            {item.label}
                          </span>
                          {active && (
                            <motion.span
                              layoutId="nav-mark"
                              className="absolute inset-x-3 -bottom-px h-0.5 bg-sea"
                              transition={{ type: "spring", stiffness: 420, damping: 36 }}
                            />
                          )}
                        </>
                      ),
                    })}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onSearch}
              aria-label="Jump to a page or project"
              className="hidden h-11 items-center gap-2 px-2 text-mute transition-colors hover:text-ink sm:flex"
            >
              <PiMagnifyingGlassBold aria-hidden="true" />
              <kbd className="border border-line px-1.5 py-0.5 font-mono text-[11px] leading-none">
                {isMac ? "⌘K" : "Ctrl K"}
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className={iconButtonClass}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {theme === "dark" ? <PiSunBold aria-hidden="true" /> : <PiMoonBold aria-hidden="true" />}
                </motion.span>
              </AnimatePresence>
            </button>

            {cta &&
              renderLink({
                to: cta.to,
                className:
                  "ml-2 hidden h-11 items-center gap-2 bg-sea px-4 text-sm font-medium text-on-sea transition-colors hover:bg-ink hover:text-paper md:inline-flex",
                children: (
                  <>
                    <span aria-hidden="true" className="relative flex size-1.5">
                      <span className="absolute inset-0 rounded-full bg-current opacity-60 motion-safe:animate-ping" />
                      <span className="relative size-1.5 rounded-full bg-current" />
                    </span>
                    {cta.label}
                  </>
                ),
              })}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={iconButtonClass}
            >
              {menuOpen ? <PiXBold aria-hidden="true" /> : <PiListBold aria-hidden="true" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease }}
            className="fixed inset-0 z-30 flex flex-col overflow-y-auto overscroll-contain bg-paper px-5 pt-24 pb-8 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {[{ to: "/", label: "Home" }, ...nav].map((item, index) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + index * 0.05, duration: 0.5, ease }}
                  >
                    {renderLink({
                      to: item.to,
                      className: clsx(
                        "display block py-2 text-5xl",
                        isActive(activePath, item.to) ? "text-sea" : "text-ink",
                      ),
                      "aria-current": isActive(activePath, item.to) ? "page" : undefined,
                      onClick: () => setMenuOpen(false),
                      children: item.label,
                    })}
                  </motion.li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onSearch();
              }}
              className="mt-auto flex h-11 items-center gap-2 self-start border border-mute px-4 text-sm text-mute"
            >
              <PiMagnifyingGlassBold aria-hidden="true" /> Jump to a project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
