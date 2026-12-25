"use client";

import {
  useState,
  useEffect,
  useRef,
  type FocusEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Wand2,
  Printer,
  Laptop,
  Smartphone,
  IdCard,
  BookUser,
  RefreshCw,
  Baby,
  Stamp,
  Landmark,
  Ruler,
  type LucideIcon,
} from "lucide-react";
import { LOGO_PATH, SITE_NAME } from "@/lib/site";

export interface NavLinkItem {
  label: string;
  href: string;
  target?: string;
  rel?: string;
}

export interface ToolsMenuItem {
  title: string;
  description: string;
  href: string;
  /** Tile content: a Lucide icon, or a flag emoji for country entries. */
  icon: LucideIcon | string;
  badge?: string;
}

export interface ToolsMenuGroup {
  heading: string;
  items: ToolsMenuItem[];
}

/** Columns of the Tools menu. Every /tool link must be a published guide. */
export const TOOLS_MENU: ToolsMenuGroup[] = [
  {
    heading: "Make your photo",
    items: [
      {
        title: "Passport Photo Maker",
        description: "Sized for your country",
        href: "/passport-size-photo-maker",
        icon: Wand2,
        badge: "Popular",
      },
      {
        title: "Print Template Generator",
        description: "4×6″, 5×7″ & A4 print sheets",
        href: "/passport-photo-print-template-generator",
        icon: Printer,
        badge: "Free",
      },
      {
        title: "Digital Passport Photo",
        description: "For online applications",
        href: "/tool/digital-passport-photo",
        icon: Laptop,
      },
      {
        title: "Passport Photo by Phone",
        description: "iPhone & Android settings",
        href: "/tool/take-passport-photo-with-phone",
        icon: Smartphone,
      },
      {
        title: "ID Photo",
        description: "Licences, permits & badges",
        href: "/tool/id-photo",
        icon: IdCard,
      },
    ],
  },
  {
    heading: "Passports & visas",
    items: [
      {
        title: "Passport Photo",
        description: "Size, rules & where to get one",
        href: "/tool/passport-photo",
        icon: BookUser,
      },
      {
        title: "Passport Renewal Photo",
        description: "By mail, online or in person",
        href: "/tool/passport-application-photo",
        icon: RefreshCw,
      },
      {
        title: "Baby Passport Photo",
        description: "Newborns & infants",
        href: "/tool/infant-newborn-passport-photo",
        icon: Baby,
      },
      {
        title: "Visa Photo",
        description: "Size, background & rules",
        href: "/tool/visa-photo",
        icon: Stamp,
      },
      {
        title: "Immigration Photo",
        description: "Green card, citizenship & EAD",
        href: "/tool/uscis-immigration-photos",
        icon: Landmark,
      },
    ],
  },
  {
    heading: "Countries & sizes",
    items: [
      {
        title: "US Passport & Visa",
        description: "2 × 2 in",
        href: "/tool/2x2-passport-photo",
        icon: "🇺🇸",
      },
      {
        title: "Schengen Visa Photo",
        description: "35 × 45 mm",
        href: "/tool/schengen-eu-photo-size",
        icon: "🇪🇺",
      },
      {
        title: "Indian Passport & OCI",
        description: "35 × 45 mm / square",
        href: "/tool/indian-passport-photo-oci-photo",
        icon: "🇮🇳",
      },
      {
        title: "Canadian Passport",
        description: "50 × 70 mm",
        href: "/tool/canadian-passport-photos",
        icon: "🇨🇦",
      },
      {
        title: "35 × 45 mm Photo Size",
        description: "The most widely used size",
        href: "/tool/35x45mm-passport-photo",
        icon: Ruler,
      },
    ],
  },
];

/** The Tools menu columns, shared by the desktop panel and the mobile drawer. */
function ToolsMenuGroups({
  idPrefix,
  onNavigate,
}: {
  idPrefix: string;
  onNavigate: () => void;
}) {
  return TOOLS_MENU.map((group, index) => {
    const headingId = `${idPrefix}-group-${index}`;
    return (
      <div key={group.heading}>
        <p
          id={headingId}
          className="mb-1 px-2 text-[11px] font-bold uppercase tracking-wider text-ink-500"
        >
          {group.heading}
        </p>
        <ul className="m-0 list-none p-0" aria-labelledby={headingId}>
          {group.items.map(({ icon: Icon, ...item }) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className="group/item flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-ink-50 focus-ring"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-ink-50 text-sm font-medium text-ink-950 transition-colors group-hover/item:border-brand-600 group-hover/item:bg-white"
                  aria-hidden="true"
                >
                  {typeof Icon === "string" ? (
                    Icon
                  ) : (
                    <Icon className="h-[18px] w-[18px] text-brand-600" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm font-semibold text-ink-950 transition-colors group-hover/item:text-brand-700">
                    {item.title}
                    {item.badge && (
                      <span className="shrink-0 rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-500">
                    {item.description}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  });
}

/** Brand name with the part after the first "-" or space in the brand colour. */
export function BrandWordmark({ name = SITE_NAME }: { name?: string }) {
  const match = name.match(/^(.+?)([- ].+)$/);
  if (!match) return <span>{name}</span>;
  return (
    <span>
      {match[1]}
      <span className="text-brand-600">{match[2]}</span>
    </span>
  );
}

export const DEFAULT_NAV_LINKS: NavLinkItem[] = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Guides", href: "/tool" },
  { label: "FAQ", href: "/#faq" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export interface NavbarProps {
  brandName?: ReactNode;
  brandHref?: string;
  logoSrc?: string;
  logoAlt?: string;
  logoWidth?: number;
  logoHeight?: number;
  navLinks?: NavLinkItem[];
  showToolsDropdown?: boolean;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
  ariaLabel?: string;
}

export default function Navbar({
  brandName = <BrandWordmark />,
  brandHref = "/",
  logoSrc = LOGO_PATH,
  logoAlt = `${SITE_NAME} Logo`,
  logoWidth = 32,
  logoHeight = 32,
  navLinks = DEFAULT_NAV_LINKS,
  showToolsDropdown = true,
  ctaText = "Get Started",
  ctaHref = "/passport-size-photo-maker",
  className = "",
  ariaLabel = "Main site navigation",
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const toolsMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isToolsActive =
    pathname === "/passport-size-photo-maker" ||
    pathname === "/passport-photo-print-template-generator" ||
    pathname.startsWith("/tool/");

  // Close menus on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setToolsDropdownOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // A tap or click outside the open Tools menu closes it
  useEffect(() => {
    if (!toolsDropdownOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (!toolsMenuRef.current?.contains(e.target as Node)) {
        setToolsDropdownOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [toolsDropdownOpen]);

  // Stronger surface once the page has scrolled
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hover is for mice only: a tap also fires "enter", and the click that
  // follows it would close the menu again.
  const handlePointerEnterTools = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setToolsDropdownOpen(true);
  };

  const handlePointerLeaveTools = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    dropdownTimeoutRef.current = setTimeout(() => {
      setToolsDropdownOpen(false);
    }, 150);
  };

  // Tabbing past the last link closes the menu
  const handleBlurTools = (e: FocusEvent<HTMLDivElement>) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
      setToolsDropdownOpen(false);
    }
  };

  const linkBase =
    "group relative inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium transition-colors focus-ring xl:px-3";
  const linkIdle = "text-ink-800 hover:text-ink-950";
  const linkActive = "text-ink-950";
  const underlineBase =
    "pointer-events-none absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-brand-600 transition-transform duration-300 ease-out";
  const underlineIdle =
    "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100";

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-ink-200 bg-white transition-shadow duration-200 ${
        scrolled || mobileOpen ? "shadow-soft" : ""
      } ${className}`.trim()}
      role="banner"
    >
      <div className="container-narrow flex h-16 items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href={brandHref}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 pr-2 text-lg font-bold text-ink-950 transition-opacity hover:opacity-90 focus-ring sm:text-xl"
          aria-label={`${SITE_NAME} homepage`}
        >
          {logoSrc && (
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={logoWidth}
              height={logoHeight}
              priority
              className="h-8 w-8 shrink-0 rounded-lg object-cover ring-1 ring-ink-200"
            />
          )}
          <span>{brandName}</span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden h-full items-center gap-1 lg:flex"
          aria-label={ariaLabel}
        >
          {showToolsDropdown && (
            <div
              ref={toolsMenuRef}
              className="flex h-full items-center"
              onPointerEnter={handlePointerEnterTools}
              onPointerLeave={handlePointerLeaveTools}
              onBlur={handleBlurTools}
            >
              <button
                type="button"
                onClick={() => setToolsDropdownOpen((prev) => !prev)}
                className={`${linkBase} ${isToolsActive || toolsDropdownOpen ? linkActive : linkIdle}`}
                aria-expanded={toolsDropdownOpen}
                aria-controls="tools-menu"
              >
                <span className="relative inline-block py-0.5">
                  Tools
                  <span
                    className={`${underlineBase} ${isToolsActive || toolsDropdownOpen ? "scale-x-100" : underlineIdle}`}
                    aria-hidden="true"
                  />
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-ink-500 transition-transform duration-200 ${toolsDropdownOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {toolsDropdownOpen && (
                <div
                  id="tools-menu"
                  className="absolute inset-x-0 top-full z-50 mx-auto w-[min(60rem,calc(100vw-4rem))] pt-2"
                >
                  <div className="max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl border border-ink-200 bg-white text-left shadow-lift animate-fade-in">
                    <div className="grid grid-cols-3 gap-x-4 px-5 pb-4 pt-5">
                      <ToolsMenuGroups
                        idPrefix="tools-menu"
                        onNavigate={() => setToolsDropdownOpen(false)}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-ink-200 bg-ink-50 px-7 py-3.5">
                      <span className="flex items-center gap-2 text-xs font-medium text-ink-600">
                        <span
                          className="h-2 w-2 rounded-full bg-brand-600"
                          aria-hidden="true"
                        />
                        50+ country photo formats
                      </span>
                      <Link
                        href="/tool"
                        onClick={() => setToolsDropdownOpen(false)}
                        className="inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-ink-950 transition-colors hover:text-brand-700 focus-ring"
                      >
                        Browse all photo guides
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                target={link.target}
                rel={link.rel}
                className={`${linkBase} ${isActive ? linkActive : linkIdle}`}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="relative inline-block py-0.5">
                  {link.label}
                  <span
                    className={`${underlineBase} ${isActive ? "scale-x-100" : underlineIdle}`}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {ctaText && (
            <Link
              href={ctaHref}
              className="btn-brand hidden whitespace-nowrap px-4 py-2.5 text-xs sm:inline-flex sm:text-[13px]"
            >
              {ctaText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-900 transition-colors hover:bg-ink-50 focus-ring lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer & backdrop */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 top-16 z-40 bg-ink-950/40 animate-fade-in lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-navigation-drawer"
            className="absolute left-0 right-0 top-full z-50 max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-ink-200 bg-white shadow-lift animate-fade-in lg:hidden"
          >
            <nav
              className="container-narrow flex flex-col gap-1 py-4"
              aria-label="Mobile navigation"
            >
              {showToolsDropdown && (
                <div className="mb-1">
                  <button
                    type="button"
                    onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-bold text-ink-950 hover:bg-ink-50"
                    aria-expanded={mobileToolsOpen}
                  >
                    <span className="flex items-center gap-2">
                      <Wand2
                        className="h-4 w-4 text-brand-600"
                        aria-hidden="true"
                      />
                      Photo tools
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-ink-500 transition-transform duration-200 ${mobileToolsOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>

                  {mobileToolsOpen && (
                    <div className="mt-1 space-y-4 rounded-xl border border-ink-200 px-1.5 pb-2 pt-4">
                      <ToolsMenuGroups
                        idPrefix="mobile-tools"
                        onNavigate={() => setMobileOpen(false)}
                      />
                      <Link
                        href="/tool"
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-sm font-bold text-brand-700 hover:bg-ink-50"
                      >
                        Browse all photo guides
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    target={link.target}
                    rel={link.rel}
                    className={`rounded-xl px-3 py-3 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-brand-50 text-brand-700"
                        : "text-ink-700 hover:bg-ink-50 hover:text-ink-950"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {ctaText && (
                <Link
                  href={ctaHref}
                  className="btn-brand btn-lg mt-3 w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  {ctaText}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
