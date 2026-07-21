"use client";

import { useState } from "react";
import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

const NAV_LINKS = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/#experiencia", label: "Experiência" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contato", label: "Contato" },
];

const SOCIAL_LINKS = [
  {
    href: "https://github.com/diogocarvalhofaria",
    label: "GitHub",
    icon: GithubIcon,
  },
  {
    href: "https://www.linkedin.com/in/diogo-faria-/",
    label: "LinkedIn",
    icon: LinkedinIcon,
  },
];

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      className="h-6 w-6"
    >
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      className="h-6 w-6"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="shrink-0 font-mono text-sm font-semibold text-zinc-50"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          diogo<span className="text-amber-500">.</span>faria
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden md:block"
        >
          <ul className="flex items-center gap-4 whitespace-nowrap text-sm text-zinc-400">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-zinc-50"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="hidden shrink-0 items-center gap-3 border-l border-zinc-800 pl-4 md:flex">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="block text-zinc-500 transition-colors hover:text-amber-500"
              >
                <link.icon />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          className="text-zinc-400 transition-colors hover:text-amber-500 md:hidden"
        >
          {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-zinc-800 bg-zinc-950 md:hidden"
        >
          <nav aria-label="Navegação mobile" className="px-4 py-2 sm:px-6">
            <ul className="flex flex-col divide-y divide-zinc-800">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-4 font-mono text-lg text-zinc-300 transition-colors hover:text-amber-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-6 border-t border-zinc-800 px-4 py-4 sm:px-6">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-amber-500"
                >
                  <link.icon />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
