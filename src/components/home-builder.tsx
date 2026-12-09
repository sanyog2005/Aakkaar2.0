"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const COLS = 18;
const ROWS = 10;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

type View = { scale: number; x: number; y: number };

const fitted: View = { scale: 1, x: 0, y: 0 };

type Kind = "cement" | "brick" | "paint" | "window" | "door" | "slab";
type Tool = Kind | "roof" | "erase";

type Cell = {
  kind: Kind;
  color: string;
  part?: "top" | "bottom";
};

type Roof = { id: string; c: number; r: number; w: number };

type Plan = { cells: (Cell | null)[][]; roofs: Roof[] };

const PLASTER = "#e4d5c4";

const paints = [
  { name: "Plaster", value: PLASTER },
  { name: "Paper", value: "#f4efe6" },
  { name: "Clay", value: "#c4785a" },
  { name: "Sage", value: "#8d9478" },
  { name: "Ochre", value: "#c4a06a" },
  { name: "Ink", value: "#2c2824" },
] as const;

const tools: { id: Tool; label: string }[] = [
  { id: "cement", label: "Cement" },
  { id: "brick", label: "Brick" },
  { id: "paint", label: "Paint" },
  { id: "window", label: "Window" },
  { id: "door", label: "Door" },
  { id: "slab", label: "Floor" },
  { id: "roof", label: "Roof" },
  { id: "erase", label: "Erase" },
];

function emptyPlan(): Plan {
  return { cells: Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => null)), roofs: [] };
}

function makeHome(): Plan {
  const plan = emptyPlan();
  for (let c = 5; c <= 13; c += 1) plan.cells[8][c] = { kind: "cement", color: PLASTER };
  for (let r = 6; r <= 7; r += 1) {
    for (let c = 6; c <= 12; c += 1) plan.cells[r][c] = { kind: "brick", color: PLASTER };
  }
  plan.cells[7][9] = { kind: "door", color: PLASTER, part: "bottom" };
  plan.cells[6][9] = { kind: "door", color: PLASTER, part: "top" };
  plan.cells[6][7] = { kind: "window", color: PLASTER };
  plan.cells[6][11] = { kind: "window", color: PLASTER };
  plan.roofs = [{ id: "roof-main", c: 6, r: 4, w: 7 }];
  return plan;
}

function clonePlan(plan: Plan): Plan {
  return {
    cells: plan.cells.map((row) => row.map((cell) => (cell ? { ...cell } : null))),
    roofs: plan.roofs.map((roof) => ({ ...roof })),
  };
}

function isMass(cell: Cell | null) {
  return Boolean(cell);
}

function storeyMaterial(cell: Cell): Cell {
  if (cell.kind === "brick") return { kind: "brick", color: PLASTER };
  if (cell.kind === "paint") return { kind: "paint", color: cell.color };
  return { kind: "paint", color: PLASTER };
}

let roofSerial = 0;

function clampView(view: View, width: number, height: number): View {
  const minX = Math.min(0, width - width * view.scale);
  const minY = Math.min(0, height - height * view.scale);
  return {
    scale: view.scale,
    x: Math.min(0, Math.max(minX, view.x)),
    y: Math.min(0, Math.max(minY, view.y)),
  };
}

function describe(plan: Plan) {
  const wallRows = plan.cells.filter((row) => row.some((cell) => cell && cell.kind !== "cement" && cell.kind !== "slab")).length;
  const storeys = Math.max(1, Math.ceil(wallRows / 2));
  const finishes = new Set<string>();
  for (const row of plan.cells) {
    for (const cell of row) {
      if (!cell) continue;
      if (cell.kind === "cement") finishes.add("cement");
      if (cell.kind === "brick") finishes.add("brick");
      if (cell.kind === "paint") finishes.add(paints.find((paint) => paint.value === cell.color)?.name.toLowerCase() ?? "paint");
      if (cell.kind === "window") finishes.add("windows");
      if (cell.kind === "door") finishes.add("a door");
    }
  }
  if (plan.roofs.length) finishes.add("a roof");
  const list = [...finishes];
  return `${storeys} ${storeys === 1 ? "storey" : "storeys"}${list.length ? ` · ${list.join(", ")}` : ""}`;
}

export function HomeBuilder() {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const painting = useRef(false);
  const space = useRef(false);
  const pan = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const viewRef = useRef<View>(fitted);
  const unbindWheel = useRef<(() => void) | null>(null);
  const [plan, setPlan] = useState<Plan>(makeHome);
  const [tool, setTool] = useState<Tool>("paint");
  const [color, setColor] = useState<string>(PLASTER);
  const [note, setNote] = useState("");
  const [view, setView] = useState<View>(fitted);
  const [grabbing, setGrabbing] = useState(false);

  function commitView(next: View) {
    const rect = viewportRef.current?.getBoundingClientRect();
    const clamped = rect ? clampView(next, rect.width, rect.height) : next;
    viewRef.current = clamped;
    setView(clamped);
  }

  function zoomAt(clientX: number, clientY: number, nextScale: number) {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    const current = viewRef.current;
    const scale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextScale));
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const cx = (px - current.x) / current.scale;
    const cy = (py - current.y) / current.scale;
    commitView({ scale, x: px - cx * scale, y: py - cy * scale });
  }

  function zoomBy(factor: number) {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, viewRef.current.scale * factor);
  }

  const bindViewport = useCallback((node: HTMLDivElement | null) => {
    unbindWheel.current?.();
    unbindWheel.current = null;
    viewportRef.current = node;
    if (!node) return;
    const viewport = node;
    function onWheel(event: WheelEvent) {
      event.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const current = viewRef.current;
      const scale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current.scale * (event.deltaY < 0 ? 1.12 : 1 / 1.12)));
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      const cx = (px - current.x) / current.scale;
      const cy = (py - current.y) / current.scale;
      const next = clampView({ scale, x: px - cx * scale, y: py - cy * scale }, rect.width, rect.height);
      viewRef.current = next;
      setView(next);
    }
    viewport.addEventListener("wheel", onWheel, { passive: false });
    unbindWheel.current = () => viewport.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.code !== "Space" || event.repeat) return;
      const root = rootRef.current;
      if (!root || (!root.contains(document.activeElement) && !root.matches(":hover"))) return;
      space.current = true;
      setGrabbing(true);
      event.preventDefault();
    }
    function onKeyUp(event: KeyboardEvent) {
      if (event.code !== "Space") return;
      space.current = false;
      setGrabbing(false);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  function cellAt(event: { clientX: number; clientY: number }) {
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const c = Math.floor(((event.clientX - rect.left) / rect.width) * COLS);
    const r = Math.floor(((event.clientY - rect.top) / rect.height) * ROWS);
    if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return null;
    return { r, c };
  }

  function stamp(current: Plan, r: number, c: number, drag: boolean): Plan {
    const next = clonePlan(current);
    if (tool === "roof") {
      if (drag) return current;
      const width = 5;
      const start = Math.min(COLS - width, Math.max(0, c - 2));
      roofSerial += 1;
      next.roofs = [...next.roofs, { id: `roof-${roofSerial}`, c: start, r: Math.max(0, r - 1), w: width }];
      return next;
    }
    if (tool === "erase") {
      const hit = next.roofs.findIndex((roof) => r >= roof.r && r < roof.r + 2 && c >= roof.c && c < roof.c + roof.w);
      if (hit !== -1 && !drag) {
        next.roofs = next.roofs.filter((_, index) => index !== hit);
        return next;
      }
      const cell = next.cells[r][c];
      if (cell?.kind === "door") {
        next.cells[r][c] = null;
        if (cell.part === "bottom" && r > 0 && next.cells[r - 1][c]?.kind === "door") next.cells[r - 1][c] = null;
        if (cell.part === "top" && r < ROWS - 1 && next.cells[r + 1][c]?.kind === "door") next.cells[r + 1][c] = null;
      } else {
        next.cells[r][c] = null;
      }
      return next;
    }
    if (tool === "door") {
      if (drag) return current;
      const bottom = Math.min(ROWS - 1, r === 0 ? 1 : r);
      const top = bottom - 1;
      next.cells[bottom][c] = { kind: "door", color, part: "bottom" };
      if (top >= 0) next.cells[top][c] = { kind: "door", color, part: "top" };
      return next;
    }
    if (tool === "paint") next.cells[r][c] = { kind: "paint", color };
    else if (tool === "brick") next.cells[r][c] = { kind: "brick", color: PLASTER };
    else if (tool === "cement") next.cells[r][c] = { kind: "cement", color: PLASTER };
    else if (tool === "window") next.cells[r][c] = { kind: "window", color: PLASTER };
    else if (tool === "slab") next.cells[r][c] = { kind: "slab", color: PLASTER };
    return next;
  }

  function paintAt(event: { clientX: number; clientY: number }, drag: boolean) {
    const cell = cellAt(event);
    if (!cell) return;
    setPlan((current) => stamp(current, cell.r, cell.c, drag));
    setNote("");
  }

  function addFloor() {
    if (plan.roofs.some((roof) => roof.r < 2)) {
      setNote("This sheet holds the floors it can. Begin a conversation for a taller house.");
      return;
    }
    setNote("");
    setPlan((current) => {
      if (current.roofs.some((roof) => roof.r < 2)) return current;
      const next = clonePlan(current);
      next.roofs = next.roofs.map((roof) => ({ ...roof, r: roof.r - 2 }));
      for (let c = 0; c < COLS; c += 1) {
        let top = -1;
        for (let r = 0; r < ROWS; r += 1) {
          if (isMass(current.cells[r][c])) {
            top = r;
            break;
          }
        }
        if (top < 2) continue;
        const sample = current.cells[top][c];
        if (!sample || sample.kind === "cement") continue;
        const material = storeyMaterial(sample);
        if (!next.cells[top - 2][c]) next.cells[top - 2][c] = { ...material };
        if (!next.cells[top - 1][c]) next.cells[top - 1][c] = { ...material };
      }
      return next;
    });
  }

  return (
    <div ref={rootRef} className="border border-line bg-paper-deep/40">
      <div className="flex flex-col lg:flex-row">
        <div className="flex gap-2 overflow-x-auto border-b border-line p-3 lg:w-44 lg:flex-col lg:border-r lg:border-b-0" role="toolbar" aria-label="Home pieces">
          {tools.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tool === item.id}
              onClick={() => setTool(item.id)}
              className={`flex items-center gap-3 px-2 py-2 text-left text-[12px] tracking-[0.12em] uppercase ${tool === item.id ? "bg-ink text-paper" : "hover:bg-paper"}`}
            >
              <ShapeSwatch kind={item.id} color={color} />
              {item.label}
            </button>
          ))}
          <button type="button" onClick={addFloor} className="px-2 py-2 text-left text-[12px] tracking-[0.12em] uppercase hover:bg-paper">
            Add a floor
          </button>
          <button
            type="button"
            onClick={() => {
              setPlan(makeHome());
              setNote("");
              commitView(fitted);
            }}
            className="px-2 py-2 text-left text-[12px] tracking-[0.12em] text-muted uppercase hover:bg-paper"
          >
            Start again
          </button>
        </div>
        <div className="min-w-0 flex-1 p-4 md:p-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm text-muted">{describe(plan)}</p>
            <div className="flex items-center border border-line" role="group" aria-label="Zoom">
              <button type="button" aria-label="Zoom out" disabled={view.scale <= MIN_ZOOM} onClick={() => zoomBy(1 / 1.25)} className="px-3 py-1.5 text-sm disabled:opacity-30">
                −
              </button>
              <button type="button" onClick={() => commitView(fitted)} className="min-w-14 border-x border-line px-2 py-1.5 text-xs tabular-nums">
                {Math.round(view.scale * 100)}%
              </button>
              <button type="button" aria-label="Zoom in" disabled={view.scale >= MAX_ZOOM} onClick={() => zoomBy(1.25)} className="px-3 py-1.5 text-sm disabled:opacity-30">
                +
              </button>
            </div>
            <div className="flex flex-wrap gap-2" role="listbox" aria-label="Paint colours">
              {paints.map((paint) => (
                <button
                  key={paint.name}
                  type="button"
                  aria-label={paint.name}
                  aria-pressed={color === paint.value && tool === "paint"}
                  onClick={() => {
                    setColor(paint.value);
                    setTool("paint");
                  }}
                  className={`size-7 border ${color === paint.value && tool === "paint" ? "border-ink" : "border-ink/20"}`}
                  style={{ background: paint.value }}
                />
              ))}
            </div>
          </div>
          <div
            ref={bindViewport}
            data-lenis-prevent-wheel
            className={`relative overflow-hidden bg-[#efe6d8] touch-none ${grabbing ? "cursor-grabbing" : ""}`}
            style={{ aspectRatio: `${COLS} / ${ROWS}` }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              if (event.button === 1 || space.current) {
                pan.current = { x: event.clientX, y: event.clientY, vx: viewRef.current.x, vy: viewRef.current.y };
                setGrabbing(true);
                return;
              }
              if (event.button !== 0) return;
              painting.current = true;
              paintAt(event, false);
            }}
            onPointerMove={(event) => {
              if (pan.current) {
                const rect = viewportRef.current?.getBoundingClientRect();
                if (!rect) return;
                commitView({
                  ...viewRef.current,
                  x: pan.current.vx + event.clientX - pan.current.x,
                  y: pan.current.vy + event.clientY - pan.current.y,
                });
                return;
              }
              if (!painting.current) return;
              paintAt(event, true);
            }}
            onPointerUp={() => {
              painting.current = false;
              pan.current = null;
              setGrabbing(space.current);
            }}
          >
          <div
            ref={gridRef}
            role="application"
            aria-label="House elevation"
            className="absolute inset-0 grid"
            style={{
              gridTemplateColumns: `repeat(${COLS}, 1fr)`,
              gridTemplateRows: `repeat(${ROWS}, 1fr)`,
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
              transformOrigin: "0 0",
            }}
          >
            {plan.cells.flatMap((row, r) =>
              row.map((cell, c) => (
                <div key={`${r}-${c}`} className="relative min-h-0 min-w-0">
                  {cell ? <Piece cell={cell} /> : null}
                </div>
              )),
            )}
            {plan.roofs.map((roof) => (
              <svg
                key={roof.id}
                aria-hidden="true"
                className="pointer-events-none absolute"
                viewBox="0 0 100 60"
                preserveAspectRatio="none"
                style={{
                  left: `${(roof.c / COLS) * 100}%`,
                  top: `${(roof.r / ROWS) * 100}%`,
                  width: `${(roof.w / COLS) * 100}%`,
                  height: `${(2 / ROWS) * 100}%`,
                }}
              >
                <polygon points="50,4 98,56 2,56" fill="#3c342c" />
                <polygon points="50,14 90,56 10,56" fill="#4a4036" />
              </svg>
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-ink/30" />
          </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="text-muted">{note || "Click a piece, then the elevation. Scroll to zoom, or hold space and drag to move the sheet."}</p>
            <Link href="/contact" className="link-quiet">
              Begin with this house
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShapeSwatch({ kind, color }: { kind: Tool; color: string }) {
  return (
    <span className="relative block h-6 w-6 shrink-0 border border-ink/15 bg-paper">
      {kind === "roof" ? (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <polygon points="12,3 22,21 2,21" fill="#3c342c" />
        </svg>
      ) : kind === "erase" ? (
        <span className="absolute inset-1 border border-dashed border-ink/50" />
      ) : (
        <span className="absolute inset-0.5">
          <Piece cell={{ kind: kind === "paint" ? "paint" : kind, color, part: "bottom" }} />
        </span>
      )}
    </span>
  );
}

function Piece({ cell }: { cell: Cell }) {
  if (cell.kind === "cement") return <span className="home-cement absolute inset-0" />;
  if (cell.kind === "brick") return <span className="home-brick absolute inset-0" />;
  if (cell.kind === "paint") return <span className="absolute inset-0" style={{ background: cell.color }} />;
  if (cell.kind === "slab") return <span className="absolute inset-x-0 bottom-0 h-1/3 bg-[#8c7355]" />;
  if (cell.kind === "window") {
    return (
      <span className="absolute inset-1 bg-[#d5e3e6]">
        <span className="absolute inset-y-0 left-1/2 w-px bg-ink/35" />
        <span className="absolute inset-x-0 top-1/2 h-px bg-ink/35" />
      </span>
    );
  }
  return (
    <span className="absolute inset-x-1 inset-y-0 bg-[#5c4033]">
      <span className="absolute inset-1 border border-[#e7dfd2]/35" />
      {cell.part !== "top" ? <span className="absolute top-1/2 right-1 size-1 rounded-full bg-[#e7dfd2]" /> : null}
    </span>
  );
}
