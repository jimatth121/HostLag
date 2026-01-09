"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { FiChevronDown, FiX } from "react-icons/fi";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Domain",
    href: "#",
    dropdown: [
      {
        label: "Register a Domain",
        href: "https://hostlag.com/client/cart.php?a=add&domain=register",
      },
      {
        label: "Transfer a Domain",
        href: "https://hostlag.com/client/cart.php?a=add&domain=transfer",
      },
      {
        label: "Renew a Domain",
        href: "https://hostlag.com/client/index.php?rp=/login",
      },
    ],
  },
  {
    label: "Hosting",
    href: "#",
    dropdown: [
      { label: "Shared Hosting", href: "/hosting/shared" },
      { label: "Reseller Hosting", href: "/hosting/reseller" },
      { label: "VPS Hosting", href: "/hosting/vps" },
    ],
  },
  {
    label: "Security",
    href: "#",
    dropdown: [
      {
        label: "Site Security",
        href: "https://hostlag.com/client/index.php?rp=/store/sitelock",
      },
      {
        label: "Email Security",
        href: "https://hostlag.com/client/index.php?rp=/store/sitelock",
      },
    ],
  },
  {
    label: "Website",
    href: "#",
    dropdown: [
      {
        label: "Site Builder",
        href: "https://hostlag.com/client/index.php?rp=/store/site-builder",
      },
      { label: "Website Design", href: "/website/design" },
      {
        label: "Site Backup",
        href: "https://hostlag.com/client/index.php?rp=/store/codeguard",
      },
      {
        label: "SEO Tools",
        href: "https://hostlag.com/client/index.php?rp=/store/marketgoo",
      },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <path d="M20.4 2.9H3.6A1.6 1.6 0 0 0 2 4.5v15A1.6 1.6 0 0 0 3.6 21h9v-6.4H10.5V12h2.1V9.8c0-2.1 1.2-3.4 3.2-3.4.9 0 1.7.1 1.9.1v2.3h-1.3c-1 0-1.2.5-1.2 1.2V12h2.4l-.3 2.6h-2.1V21h4.1a1.6 1.6 0 0 0 1.6-1.6v-15a1.6 1.6 0 0 0-1.6-1.6Z" />
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 4a5 5 0 1 0 0 10a5 5 0 0 0 0-10Zm6-1a1 1 0 1 0 0 2a1 1 0 0 0 0-2Z" />
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <path d="M22.5 6.6c-.8.4-1.6.6-2.5.7.9-.5 1.6-1.3 1.9-2.3-.8.5-1.8.9-2.8 1.1A4.4 4.4 0 0 0 16 4c-2.4 0-4.3 2-4.3 4.4 0 .3 0 .7.1 1A12.6 12.6 0 0 1 3 5.2a4.4 4.4 0 0 0 1.4 5.9c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.4.1-.8.2-1.3.2-.3 0-.6 0-.8-.1.6 1.8 2.2 3.2 4.2 3.2A8.9 8.9 0 0 1 2 20c2 1.3 4.4 2 6.9 2 8.3 0 12.9-7 12.9-13 0-.2 0-.4 0-.6.9-.7 1.6-1.4 2.2-2.4Z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <path d="M6.5 9.5H3.2V21h3.3V9.5Zm-1.6-1.5a1.9 1.9 0 1 0-1.9-1.9 1.9 1.9 0 0 0 1.9 1.9Zm16.1 5.9c0-3.3-1.7-4.9-4.1-4.9a3.6 3.6 0 0 0-3.2 1.7v-1.2h-3.3V21h3.3v-6.2c0-1.6.3-3.2 2.2-3.2s1.9 1.8 1.9 3.3V21H21v-7.1Z" />
    ),
  },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<string[]>([]);
  const pathname = usePathname();

  const toggleDropdown = (label: string) => {
    setOpenDropdowns((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  return (
    <header>
      <div className="hidden bg-[#0b0b2e] text-white md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2 text-xs">
          <div className="flex items-center gap-6 font-medium tracking-wide">
            <span>+234 913 9168 118</span>
            <span>hostlagsupport@hostlag.com</span>
          </div>
          <div className="flex items-center gap-3 text-white/90">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full transition hover:text-[#d7ff00]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  {item.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Image
            src="/images/hostlag-logo.png"
            alt="Hostlag logo"
            width={160}
            height={48}
            className="h-auto w-[150px]"
          />

          <nav className="hidden items-center gap-6 text-[13px] font-semibold uppercase tracking-[0.15em] text-[#0b0b2e] lg:flex">
            {navItems.map((item) => {
              const isActive =
                item.href !== "#" &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href));
              const hasDropdown = Boolean(item.dropdown);
              return (
                <div key={item.label} className="relative group">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 transition ${
                      isActive ? "text-[#2d2df5]" : "hover:text-[#151556]"
                    }`}
                  >
                    {item.label}
                    {hasDropdown ? (
                      <FiChevronDown className="h-4 w-4" aria-hidden="true" />
                    ) : null}
                  </Link>
                  {hasDropdown ? (
                    <div className="absolute left-0 top-full z-20 mt-3 w-56 rounded-lg border border-[#0b0b2e] bg-[#0b0b2e] pb-3 pt-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#d7ff00] opacity-0 invisible pointer-events-none shadow-lg transition group-hover:visible group-hover:opacity-100 group-hover:pointer-events-auto before:absolute before:-top-3 before:left-0 before:h-3 before:w-full before:content-['']">
                      <div className="absolute -top-2 left-6 h-4 w-4 rotate-45 border-l border-t border-[#0b0b2e] bg-[#0b0b2e]" />
                      <ul className="space-y-2 px-4">
                        {item.dropdown?.map((link) => (
                          <li key={`${link.href}-${link.label}`}>
                            <Link
                              href={link.href}
                              className="block rounded-md px-2 py-2 text-[#d7ff00] transition hover:text-white"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://hostlag.com/client/index.php?rp=/login"
              className="hidden rounded-md bg-[#0b0b2e] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-sm transition hover:bg-[#10104a] md:inline-flex"
            >
              Login
            </a>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 lg:hidden"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(true)}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-80 max-w-full flex-col gap-8 overflow-y-auto bg-white px-6 py-6 shadow-2xl transition-transform lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between">
          <Image
            src="/images/hostlag-logo.png"
            alt="Hostlag logo"
            width={140}
            height={42}
            className="h-auto w-[130px]"
          />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700"
            aria-label="Close menu"
            onClick={() => setIsMenuOpen(false)}
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#0b0b2e]">
          {navItems.map((item) => {
            const hasDropdown = Boolean(item.dropdown);
            const isOpen = openDropdowns.includes(item.label);
            return (
              <div key={item.label}>
                {hasDropdown ? (
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-md px-2 py-3 text-left transition hover:bg-slate-100"
                    onClick={() => toggleDropdown(item.label)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.label}</span>
                    <FiChevronDown
                      className={`h-4 w-4 transition ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="block rounded-md px-2 py-3 transition hover:bg-slate-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
                {hasDropdown ? (
                  <div
                    className={`overflow-hidden pl-4 transition-all ${
                      isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <ul className="space-y-2 py-2 text-[12px] tracking-[0.18em] text-slate-600">
                      {item.dropdown?.map((link) => (
                        <li key={`${link.href}-${link.label}`}>
                          <Link
                            href={link.href}
                            className="block rounded-md px-2 py-2 transition hover:bg-slate-100"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="space-y-3 text-sm text-slate-600">
          <p className="font-semibold text-[#0b0b2e]">Contact</p>
          <p>+234 913 9168 118</p>
          <p>hostlagsupport@hostlag.com</p>
        </div>

        <div className="flex items-center gap-3 text-[#0b0b2e]">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
                aria-hidden="true"
              >
                {item.icon}
              </svg>
            </a>
          ))}
        </div>
      </aside>
    </header>
  );
}
