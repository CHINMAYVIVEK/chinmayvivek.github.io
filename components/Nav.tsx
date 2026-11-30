"use client";

import { useEffect, useRef, useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BookCallButton } from "@/components/BookCall";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navigation } from "@/lib/navigation";

const sectionIds = navigation.map(({ href }) => href.slice(1));

export function Nav() {
  const active = useActiveSection(sectionIds);
  const drawer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => drawer.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const current = (href: string) =>
    href === `#${active}` ? ("location" as const) : undefined;

  return (
    <header className="site-nav">
      <div className="site-container nav-inner">
        <a className="wordmark" href="#hero">
          Chinmay
          <span className="wordmark-dot" aria-hidden="true">
            .
          </span>
          <span className="sr-only"> Vivek</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} aria-current={current(href)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <BookCallButton className="button button--primary desktop-book" />
          <button
            ref={trigger}
            type="button"
            className="icon-button menu-trigger"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="mobile-navigation"
            aria-expanded={open}
            onClick={() => {
              drawer.current?.showModal();
              setOpen(true);
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      <dialog
        ref={drawer}
        id="mobile-navigation"
        className="drawer"
        aria-label="Menu"
        onClose={() => {
          setOpen(false);
          if (
            document.activeElement === document.body ||
            drawer.current?.contains(document.activeElement)
          )
            trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="drawer-inner">
          <div className="drawer-head">
            <span className="wordmark">Chinmay Vivek</span>
            <button
              type="button"
              className="icon-button"
              aria-label="Close menu"
              onClick={close}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="drawer-links">
            {navigation.map(({ href, label }, index) => (
              <a
                key={href}
                href={href}
                aria-current={current(href)}
                onClick={close}
              >
                <span className="caption" aria-hidden="true">
                  0{index + 1}
                </span>
                {label}
              </a>
            ))}
          </nav>
          <div className="drawer-foot">
            <BookCallButton
              className="button button--primary"
              onClick={close}
            />
            <SocialLinks />
            <p className="caption">Bangalore, India</p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
