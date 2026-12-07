// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight, Menu, Phone, MessageCircle, X } from "lucide-react";
// import { useEffect, useState } from "react";
// import { navigationLinks } from "@/lib/data";
// import { getCallLink, getWhatsAppLink } from "@/lib/config";

// export function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 12);
//     handleScroll();
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navItems = navigationLinks;
//   const closeMenu = () => setIsMenuOpen(false);

//   return (
//     <header
//       className={`sticky top-0 z-50 border-b border-slate-200/80 transition-all duration-200 ${
//         isScrolled ? "bg-white/85 backdrop-blur-md shadow-sm" : "bg-[#fffdf8]/90 backdrop-blur-md"
//       }`}
//     >
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
//         <Link href="/" className="flex items-center gap-3" aria-label="Varanasi Spiritual & Tourism Services home page">
//         <div className="relative h-16 w-16 overflow-hidden rounded-full border border-slate-200 bg-white shadow-sm">
//         <Image
//             src="/images/logo.png"
//             alt="Varanasi Spiritual & Tourism Services logo"
//             fill
//             className="object-contain"
//             sizes="64px"
//         />
//         </div>
//           <div>
//             <div className="text-lg font-semibold tracking-[0.18em] text-slate-900">VARANASI</div>
//             <div className="text-[10px] uppercase tracking-[0.22em] text-[#b91c1c]">Spiritual & Tourism Services</div>
//           </div>
//         </Link>

//         <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
//           {navItems.map((item) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               onClick={closeMenu}
//               className="text-sm font-medium text-slate-700 transition-colors hover:text-[#b91c1c]"
//             >
//               {item.label}
//             </Link>
//           ))}
//         </nav>

//         <div className="hidden items-center gap-3 lg:flex">
//           <a href={getWhatsAppLink("Hello, I would like to plan a Varanasi trip.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-[#b91c1c] hover:text-[#b91c1c]" aria-label="Chat with us on WhatsApp">
//             <MessageCircle className="h-4 w-4" />
//             WhatsApp
//           </a>
//           <Link href="/contact" onClick={closeMenu} className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#991b1b]" aria-label="Plan my trip">
//             Plan My Trip
//             <ArrowRight className="h-4 w-4" />
//           </Link>
//         </div>

//         <div className="flex items-center gap-2 lg:hidden">
//           <a href={getWhatsAppLink("Hello, I would like to plan a Varanasi trip.")} target="_blank" rel="noreferrer" aria-label="WhatsApp chat" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700">
//             <MessageCircle className="h-4 w-4" />
//           </a>
//           <a href={getCallLink()} aria-label="Call us" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700">
//             <Phone className="h-4 w-4" />
//           </a>
//           <button
//             type="button"
//             className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700"
//             aria-expanded={isMenuOpen}
//             aria-controls="mobile-menu"
//             aria-label="Toggle menu"
//             onClick={() => setIsMenuOpen((open) => !open)}
//           >
//             {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//           </button>
//         </div>
//       </div>

//       {isMenuOpen && (
//         <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
//           <nav className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4" aria-label="Mobile navigation">
//             {navItems.map((item) => (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 onClick={closeMenu}
//                 className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
//               >
//                 {item.label}
//               </Link>
//             ))}
//             <Link href="/contact" onClick={closeMenu} className="mt-2 inline-flex items-center justify-center rounded-full bg-[#b91c1c] px-4 py-2.5 text-sm font-medium text-white">
//               Plan My Trip
//             </Link>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Phone, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigationLinks } from "@/lib/data";
import { getCallLink, getWhatsAppLink } from "@/lib/config";

const WHATSAPP_MESSAGE = "Hello, I would like to plan a Varanasi trip.";
const desktopNavigationHrefs = new Set([
  "/",
  "/packages",
  "/tours?category=spiritual",
  "/cab-rental",
  "/destinations",
]);

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const navItems = navigationLinks;
  const closeMenu = () => setIsMenuOpen(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const iconButton =
    "inline-flex h-9 w-9 items-center justify-center rounded-full border border-amber-200/70 bg-white text-slate-700 shadow-sm transition hover:border-[#b91c1c] hover:text-[#b91c1c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b91c1c] focus-visible:ring-offset-2 sm:h-10 sm:w-10";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#fffdf8]/90 shadow-[0_8px_30px_-12px_rgba(120,53,15,0.25)] backdrop-blur-xl"
          : "bg-[#fffdf8]/75 backdrop-blur-md"
      }`}
    >
      {/* Saffron-to-vermilion thread along the top edge */}
      <div className="h-[3px] w-full bg-gradient-to-r from-amber-400 via-orange-500 to-[#b91c1c]" />

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 transition-all duration-300 sm:px-6 lg:px-8 ${
          isScrolled ? "py-2" : "py-3.5"
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b91c1c] focus-visible:ring-offset-2 sm:gap-3"
          aria-label="Varanasi Spiritual & Tourism Services home page"
        >
          <div
            className={`relative shrink-0 overflow-hidden rounded-full bg-white p-0.5 shadow-md ring-2 ring-amber-400/70 ring-offset-2 ring-offset-[#fffdf8] transition-all duration-300 group-hover:ring-[#b91c1c]/70 ${
              isScrolled ? "h-10 w-10 sm:h-12 sm:w-12" : "h-11 w-11 sm:h-14 sm:w-14"
            }`}
          >
            <Image
              src="/images/logo.png"
              alt="Varanasi Spiritual & Tourism Services logo"
              fill
              className="rounded-full object-contain"
              sizes="64px"
              priority
            />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="text-base font-semibold tracking-[0.08em] text-slate-900 sm:text-lg sm:tracking-[0.1em]">
              HARIDWAR
            </div>
            <div className="mt-0.5 flex items-center gap-2 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.08em] text-[#b91c1c] sm:text-[10px] sm:tracking-[0.16em]">
              <span className="hidden h-px w-5 bg-gradient-to-r from-amber-400 to-[#b91c1c] sm:block" />
              Spiritual &amp; Tourism Services
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-amber-200/60 bg-white/70 p-1 shadow-sm xl:flex"
          aria-label="Main navigation"
        >
          {navItems.filter((item) => desktopNavigationHrefs.has(item.href)).map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-2.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b91c1c] ${
                  active
                    ? "bg-[#b91c1c] text-white shadow-sm"
                    : "text-slate-700 hover:bg-amber-50 hover:text-[#b91c1c]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-amber-50 hover:text-[#b91c1c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b91c1c]"
          >
            More
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isMenuOpen ? "rotate-180" : ""}`} />
          </button>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={getWhatsAppLink(WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800 transition hover:border-emerald-400 hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            aria-label="Chat with us on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <Link
            href="/contact"
            onClick={closeMenu}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b91c1c] to-[#dc2626] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-900/20 transition hover:shadow-lg hover:shadow-red-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b91c1c] focus-visible:ring-offset-2"
            aria-label="Plan my trip"
          >
            Plan My Trip
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex shrink-0 items-center gap-1 xl:hidden sm:gap-2">
          <a
            href={getWhatsAppLink(WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp chat"
            className={`${iconButton} max-[375px]:hidden`}
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a href={getCallLink()} aria-label="Call us" className={iconButton}>
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            className={`${iconButton} ${isMenuOpen ? "border-[#b91c1c] bg-[#b91c1c] text-white hover:text-white" : ""}`}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu (always mounted so it can animate open/closed) */}
      <div
        id="mobile-menu"
        className={`grid transition-all duration-300 ease-out ${
          isMenuOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-1 border-t border-amber-200/60 px-4 py-4"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-amber-50 text-[#b91c1c]"
                      : "text-slate-700 hover:bg-amber-50/70 hover:text-[#b91c1c]"
                  }`}
                >
                  {item.label}
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#b91c1c]" />}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={closeMenu}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b91c1c] to-[#dc2626] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-red-900/20"
            >
              Plan My Trip
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}