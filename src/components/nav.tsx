"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

function isCurrent(href: string, pathname: string) {
  if (href === "/work") return pathname.startsWith("/work");
  if (href === "/explore") return pathname.startsWith("/explore");
  return pathname === href;
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activePath, setActivePath] = useState(pathname);
  const menu = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const [mark, setMark] = useState({ left: 0, width: 0 });

  if (activePath !== pathname) {
    setActivePath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      firstLink.current?.focus();
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const list = bar.current;
    if (!list) return;
    const place = () => {
      if (list.getClientRects().length === 0) return;
      const current = list.querySelector<HTMLElement>('[aria-current="page"]');
      if (!current) {
        setMark({ left: 0, width: 0 });
        return;
      }
      const listBox = list.getBoundingClientRect();
      const box = current.getBoundingClientRect();
      setMark({ left: box.left - listBox.left, width: box.width });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useGSAP(
    () => {
      const root = menu.current;
      if (!open || !root) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(root.querySelectorAll("[data-menu-link]"), {
          y: 24,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.6,
          ease: "power3.out",
        });
      });
      return () => media.revert();
    },
    { dependencies: [open], revertOnUpdate: true },
  );

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex h-[var(--nav-h)] items-center justify-between border-b border-line bg-paper frame">
        <Link href="/" className="flex items-center gap-3" aria-current={pathname === "/" ? "page" : undefined}>
          <span aria-hidden="true" className="relative block size-[1.15rem] border border-ink">
            <span className="absolute inset-[3px] border border-clay" />
          </span>
          <span className="font-serif text-[1.7rem] leading-none tracking-[-0.03em]">{site.name}</span>
        </Link>
        <nav ref={bar} className="relative hidden h-full items-center gap-4 lg:flex" aria-label="Primary">
          {nav.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href, pathname) ? "page" : undefined}
              className="text-[11px] tracking-[0.14em] uppercase"
            >
              <span className="mr-1.5 text-stone">0{index + 1}</span>
              {item.label}
            </Link>
          ))}
          <span aria-hidden="true" className="nav-mark" style={{ left: mark.left, width: mark.width }} />
        </nav>
        <button
          ref={toggle}
          type="button"
          className="text-[13px] tracking-[0.14em] uppercase lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>
      {open ? (
        <div ref={menu} id="site-menu" className="fixed inset-0 z-40 overflow-y-auto bg-paper pt-[var(--nav-h)]">
          <div className="flex min-h-full flex-col">
          <nav className="frame flex flex-1 flex-col justify-center py-8" aria-label="Mobile">
            <p className="mb-6 text-[11px] tracking-[0.18em] text-stone uppercase">Index</p>
            <div className="flex flex-col gap-3 border-l border-line pl-6">
              {nav.map((item, index) => (
                <Link
                  key={item.href}
                  ref={index === 0 ? firstLink : undefined}
                  href={item.href}
                  data-menu-link
                  className="flex items-baseline gap-4 font-serif text-5xl leading-none tracking-[-0.03em]"
                  aria-current={isCurrent(item.href, pathname) ? "page" : undefined}
                >
                  <span className="text-[13px] tracking-[0.16em] text-stone">0{index + 1}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
          <p className="frame pb-10 text-sm text-muted">{site.email}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
