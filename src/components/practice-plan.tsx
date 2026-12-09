"use client";

import { useState, type CSSProperties } from "react";

type Room = {
  title: string;
  text: string;
};

export function PracticePlan({ rooms }: { rooms: readonly Room[] }) {
  const [active, setActive] = useState(0);
  const columns = rooms.map((_, index) => (index === active ? "1.6fr" : "0.85fr")).join(" ");

  return (
    <div
      className="mt-10 grid grid-cols-1 border border-line md:min-h-[22rem] md:[grid-template-columns:var(--rooms)]"
      style={{ "--rooms": columns } as CSSProperties}
    >
      {rooms.map((room, index) => {
        const open = index === active;
        return (
          <article
            key={room.title}
            onMouseEnter={() => setActive(index)}
            className={`flex flex-col border-t border-line px-5 py-6 transition-colors duration-500 first:border-t-0 md:border-t-0 md:border-l md:first:border-l-0 ${open ? "bg-paper-deep/70" : ""}`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[11px] tracking-[0.18em] text-stone">0{index + 1}</p>
              <p className="text-[11px] tracking-[0.16em] text-stone uppercase">{open ? "In the room" : "Room"}</p>
            </div>
            <svg viewBox="0 0 120 72" aria-hidden="true" className={`my-6 text-ink ${open ? "h-24 w-full max-w-[12rem]" : "h-16 w-full max-w-[7rem] md:opacity-70"}`}>
              <path d="M8 10 H112 V62 H8 Z M8 28 V44" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M8 36 H26" fill="none" stroke="currentColor" strokeWidth="1.4" />
              {open ? <circle cx="60" cy="36" r="3" fill="currentColor" /> : null}
            </svg>
            <h3 className="mt-auto font-serif text-3xl tracking-[-0.03em] md:text-4xl">
              <button type="button" aria-pressed={open} onClick={() => setActive(index)} onFocus={() => setActive(index)} className="text-left">
                {room.title}
              </button>
            </h3>
            <p className={`overflow-hidden text-sm leading-relaxed text-muted transition-all duration-500 ${open ? "mt-4 max-h-40 opacity-100" : "max-h-0 opacity-0 max-md:mt-4 max-md:max-h-40 max-md:opacity-100"}`}>
              {room.text}
            </p>
          </article>
        );
      })}
    </div>
  );
}
