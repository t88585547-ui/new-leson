"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { party } from "@/data/party";

const LINKS = [
  { id: "about", num: "01", label: "รู้จักพรรค" },
  { id: "team", num: "02", label: "ทีมผู้สมัคร" },
  { id: "policies", num: "03", label: "นโยบาย" },
];

/** Fixed header: glass background after scrolling, hides on scroll down, mobile sheet menu. */
export function Header({ onHome = true }: { onHome?: boolean }) {
  const pathname = usePathname();
  const onMembers = pathname === "/members" || pathname.startsWith("/members/");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const closeMenu = () => {
    if (!open) return;
    toggleRef.current?.focus();
    setOpen(false);
  };

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Scroll state (only re-renders when a boolean flips)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastY = window.scrollY;
    let scrollingDown = false;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 30);
      if (reduce) return;
      // Accumulate small scroll steps so slow gestures can reveal the menu.
      if (y <= 500 || Math.abs(y - lastY) > 6) {
        scrollingDown = y > 500 && y > lastY;
        setHidden(scrollingDown);
        lastY = y;
      } else {
        lastY = scrollingDown ? Math.max(y, lastY) : Math.min(y, lastY);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Highlight the section in view
  useEffect(() => {
    if (!onHome) return;
    const sections = ["about", "team", "policies", "vote"];
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        setActive(sections.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  // The mobile menu covers the page, so its background must also be unfocusable.
  useEffect(() => {
    const menu = menuRef.current;
    const links = menu?.querySelector<HTMLUListElement>("#nav-menu");
    if (!menu || !links) return;
    const mq = window.matchMedia("(min-width: 900px)");
    const syncMenu = () => {
      links.inert = !mq.matches && !open;
      if (mq.matches && open) setOpen(false);
    };
    syncMenu();
    mq.addEventListener("change", syncMenu);
    if (!open) return () => mq.removeEventListener("change", syncMenu);
    const background = Array.from(document.querySelectorAll<HTMLElement>(
      "body > :is(.skip-link, main, .member-hud, footer)",
    )).filter((el) => !el.inert);
    background.forEach((el) => { el.inert = true; });
    document.body.classList.add("menu-open");
    toggleRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key !== "Tab") return;
      const controls = menu.querySelectorAll<HTMLElement>("a[href], button");
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!menu.contains(document.activeElement) || document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", syncMenu);
      background.forEach((el) => { el.inert = false; });
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  const cls = [
    "site-header",
    scrolled && "is-scrolled",
    hidden && !open && "is-hidden",
    open && "menu-is-open",
  ].filter(Boolean).join(" ");

  return (
    <header className={cls} id="site-header" onFocus={() => setHidden(false)}>
      <div
        className="site-header__inner"
        ref={menuRef}
        role={open ? "dialog" : undefined}
        aria-modal={open || undefined}
        aria-label={open ? "เมนูเว็บไซต์" : undefined}
        onClick={(e) => {
          if (!open || !(e.target as HTMLElement).closest("a")) return;
          toggleRef.current?.focus();
          setOpen(false);
        }}
      >
        <Link className="brand" href={onHome ? "#top" : "/"} aria-label={`หน้าแรก ${party.partyName}`}>
          <Image className="brand__logo" src={party.logo} alt="" width={40} height={40} />
          <span className="brand__name" lang="en">{party.partyName}</span>
        </Link>
        <nav className={`nav${open ? " is-open" : ""}`} aria-label="เมนูหลัก">
          <button
            ref={toggleRef}
            className="nav__toggle"
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav__toggle-label">{open ? "ปิดเมนู" : "เมนู"}</span>
            <span className="nav__toggle-icon" aria-hidden="true"><span /><span /></span>
          </button>
          <ul className="nav__menu" id="nav-menu">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a className={`nav__link${active === l.id ? " is-active" : ""}`} href={href(l.id)}>
                  <span className="nav__num">{l.num}</span> {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                className={`nav__link${onMembers ? " is-active" : ""}`}
                href="/members"
                aria-current={onMembers ? "page" : undefined}
                onClick={closeMenu}
              >
                <span className="nav__num">04</span> สมาชิกทั้งหมด
              </Link>
            </li>
            <li>
              <a className={`nav__link nav__link--cta${active === "vote" ? " is-active" : ""}`} href={href("vote")} data-magnetic="0.25">
                วันเลือกตั้ง
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
