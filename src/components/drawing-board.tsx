"use client";

import { useEffect, useId, useRef, useState } from "react";

type Point = { x: number; y: number };

type Shape =
  | { id: string; kind: "line"; a: Point; b: Point }
  | { id: string; kind: "rect"; a: Point; b: Point }
  | { id: string; kind: "circle"; c: Point; r: number };

type Tool = "line" | "rect" | "circle" | "erase" | "pan";

type View = { x: number; y: number; scale: number };

const GRID = 20;

const SEED: Shape[] = [
  { id: "seed-wall", kind: "rect", a: { x: 40, y: 36 }, b: { x: 300, y: 210 } },
  { id: "seed-court", kind: "rect", a: { x: 110, y: 78 }, b: { x: 210, y: 168 } },
  { id: "seed-c1", kind: "circle", c: { x: 110, y: 78 }, r: 5 },
  { id: "seed-c2", kind: "circle", c: { x: 210, y: 78 }, r: 5 },
  { id: "seed-c3", kind: "circle", c: { x: 110, y: 168 }, r: 5 },
  { id: "seed-c4", kind: "circle", c: { x: 210, y: 168 }, r: 5 },
];

const tools: { id: Tool; label: string; key: string }[] = [
  { id: "line", label: "Wall", key: "L" },
  { id: "rect", label: "Room", key: "R" },
  { id: "circle", label: "Column", key: "C" },
  { id: "erase", label: "Erase", key: "E" },
  { id: "pan", label: "Pan", key: "P" },
];

function distance(a: Point, b: Point) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function snapPoint(point: Point, enabled: boolean) {
  if (!enabled) return point;
  return {
    x: Math.round(point.x / GRID) * GRID,
    y: Math.round(point.y / GRID) * GRID,
  };
}

function withOrtho(origin: Point, point: Point, enabled: boolean) {
  if (!enabled) return point;
  const dx = Math.abs(point.x - origin.x);
  const dy = Math.abs(point.y - origin.y);
  return dx > dy ? { x: point.x, y: origin.y } : { x: origin.x, y: point.y };
}

function distToSegment(point: Point, a: Point, b: Point) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = dx * dx + dy * dy;
  if (length === 0) return distance(point, a);
  const t = Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / length));
  return distance(point, { x: a.x + t * dx, y: a.y + t * dy });
}

function hits(shape: Shape, point: Point, tolerance: number) {
  if (shape.kind === "line") return distToSegment(point, shape.a, shape.b) <= tolerance;
  if (shape.kind === "circle") {
    const d = distance(point, shape.c);
    return d <= shape.r + tolerance;
  }
  const x = Math.min(shape.a.x, shape.b.x) - tolerance;
  const y = Math.min(shape.a.y, shape.b.y) - tolerance;
  const w = Math.abs(shape.b.x - shape.a.x) + tolerance * 2;
  const h = Math.abs(shape.b.y - shape.a.y) + tolerance * 2;
  return point.x >= x && point.x <= x + w && point.y >= y && point.y <= y + h;
}

function measure(kind: Tool, origin: Point, point: Point) {
  if (kind === "line") return `L  ${Math.round(distance(origin, point))}`;
  if (kind === "rect") {
    return `${Math.abs(Math.round(point.x - origin.x))} × ${Math.abs(Math.round(point.y - origin.y))}`;
  }
  if (kind === "circle") return `R  ${Math.round(distance(origin, point))}`;
  return "";
}

function promptFor(tool: Tool, drawing: boolean) {
  if (tool === "line") return drawing ? "Specify next point" : "Specify first point";
  if (tool === "rect") return drawing ? "Specify other corner" : "Specify first corner";
  if (tool === "circle") return drawing ? "Specify radius" : "Specify center point";
  if (tool === "erase") return "Select an object to erase";
  return "Drag to move the sheet";
}

let shapeSerial = 0;
function nextShapeId() {
  shapeSerial += 1;
  return `g${shapeSerial}`;
}

export function DrawingBoard() {
  const board = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const initialView: View = { x: 80, y: 70, scale: 1.6 };
  const viewRef = useRef<View>(initialView);
  const gridId = useId().replace(/:/g, "");

  const [shapes, setShapes] = useState<Shape[]>(SEED);
  const [tool, setTool] = useState<Tool>("rect");
  const [draft, setDraft] = useState<Point | null>(null);
  const [cursor, setCursor] = useState<{ sx: number; sy: number; world: Point } | null>(null);
  const [view, setView] = useState<View>(initialView);
  const [ortho, setOrtho] = useState(true);
  const [gridSnap, setGridSnap] = useState(true);
  const [spaceDown, setSpaceDown] = useState(false);
  const [command, setCommand] = useState("");
  const [notice, setNotice] = useState("");
  const panRef = useRef<{ sx: number; sy: number; vx: number; vy: number } | null>(null);
  const draftRef = useRef<Point | null>(null);
  const historyRef = useRef<Shape[][]>([]);
  const spaceRef = useRef(false);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const sx = event.clientX - rect.left;
      const sy = event.clientY - rect.top;
      const current = viewRef.current;
      const nextScale = Math.min(4, Math.max(0.4, current.scale * (event.deltaY > 0 ? 0.9 : 1.1)));
      const worldX = (sx - current.x) / current.scale;
      const worldY = (sy - current.y) / current.scale;
      setView({ scale: nextScale, x: sx - worldX * nextScale, y: sy - worldY * nextScale });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  function worldFromEvent(event: { clientX: number; clientY: number }) {
    const rect = viewport.current?.getBoundingClientRect();
    const current = viewRef.current;
    if (!rect) return { sx: 0, sy: 0, world: { x: 0, y: 0 } };
    const sx = event.clientX - rect.left;
    const sy = event.clientY - rect.top;
    return {
      sx,
      sy,
      world: { x: (sx - current.x) / current.scale, y: (sy - current.y) / current.scale },
    };
  }

  function changeDraft(point: Point | null) {
    draftRef.current = point;
    setDraft(point);
  }

  function aimedPoint(world: Point, shift: boolean) {
    const snapped = snapPoint(world, gridSnap);
    const origin = draftRef.current;
    if (!origin) return snapped;
    return withOrtho(origin, snapped, ortho || shift);
  }

  function commit(end: Point, continueLine: boolean) {
    const origin = draftRef.current;
    if (!origin || distance(origin, end) < 2) return;
    setShapes((current) => {
      historyRef.current.push(current);
      if (tool === "line") return [...current, { id: nextShapeId(), kind: "line", a: origin, b: end }];
      if (tool === "rect") return [...current, { id: nextShapeId(), kind: "rect", a: origin, b: end }];
      if (tool === "circle") return [...current, { id: nextShapeId(), kind: "circle", c: origin, r: distance(origin, end) }];
      return current;
    });
    changeDraft(continueLine && tool === "line" ? end : null);
    setNotice("");
  }

  function eraseAt(point: Point) {
    const tolerance = 10 / viewRef.current.scale;
    setShapes((current) => {
      const index = [...current].reverse().findIndex((shape) => hits(shape, point, tolerance));
      if (index === -1) return current;
      historyRef.current.push(current);
      const removeAt = current.length - 1 - index;
      return current.filter((_, shapeIndex) => shapeIndex !== removeAt);
    });
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    board.current?.focus();
    const point = worldFromEvent(event);
    const panning = tool === "pan" || spaceRef.current || event.button === 1;
    if (panning) {
      panRef.current = { sx: event.clientX, sy: event.clientY, vx: view.x, vy: view.y };
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    if (event.button !== 0) return;
    if (tool === "erase") {
      eraseAt(point.world);
      return;
    }
    const next = aimedPoint(point.world, event.shiftKey);
    if (draftRef.current) {
      commit(next, tool === "line");
      return;
    }
    changeDraft(next);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const point = worldFromEvent(event);
    setCursor({ ...point, world: aimedPoint(point.world, event.shiftKey) });
    const pan = panRef.current;
    if (!pan) return;
    setView((current) => ({
      ...current,
      x: pan.vx + (event.clientX - pan.sx),
      y: pan.vy + (event.clientY - pan.sy),
    }));
  }

  function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (panRef.current) {
      panRef.current = null;
      return;
    }
    const origin = draftRef.current;
    if (!origin || tool === "erase" || tool === "pan") return;
    const point = worldFromEvent(event);
    const next = aimedPoint(point.world, event.shiftKey);
    if (distance(origin, next) > 8) commit(next, false);
  }

  function undo() {
    const previous = historyRef.current.pop();
    if (!previous) return;
    setShapes(previous);
    changeDraft(null);
  }

  function runCommand(raw: string) {
    const value = raw.trim().toUpperCase();
    setCommand("");
    if (!value) {
      changeDraft(null);
      return;
    }
    if (value === "L" || value === "LINE" || value === "WALL") setTool("line");
    else if (["R", "REC", "RECTANG", "ROOM"].includes(value)) setTool("rect");
    else if (["C", "CIRCLE", "COLUMN"].includes(value)) setTool("circle");
    else if (value === "E" || value === "ERASE") setTool("erase");
    else if (value === "P" || value === "PAN") setTool("pan");
    else if (value === "U" || value === "UNDO") undo();
    else if (value === "RESET") {
      setShapes((current) => {
        historyRef.current.push(current);
        return SEED;
      });
      changeDraft(null);
    } else if (value === "CLEAR") {
      setShapes((current) => {
        historyRef.current.push(current);
        return [];
      });
      changeDraft(null);
    } else {
      setNotice(`Unknown command “${value}”`);
      return;
    }
    changeDraft(null);
    setNotice("");
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === " ") {
      event.preventDefault();
      spaceRef.current = true;
      setSpaceDown(true);
    }
    if (event.key === "Escape" || event.key === "Enter") changeDraft(null);
    if (event.key === "F8") {
      event.preventDefault();
      setOrtho((value) => !value);
    }
    if (event.key === "F9") {
      event.preventDefault();
      setGridSnap((value) => !value);
    }
    if ((event.key === "z" || event.key === "Z") && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      undo();
      return;
    }
    const key = event.key.toLowerCase();
    if (key === "l") setTool("line");
    if (key === "r") setTool("rect");
    if (key === "c") setTool("circle");
    if (key === "e") setTool("erase");
    if (key === "p") setTool("pan");
    if (key === "u") undo();
  }

  const previewEnd = cursor?.world;
  const preview =
    draft && previewEnd && distance(draft, previewEnd) > 1
      ? tool === "line"
        ? ({ id: "preview", kind: "line", a: draft, b: previewEnd } as const)
        : tool === "rect"
          ? ({ id: "preview", kind: "rect", a: draft, b: previewEnd } as const)
          : tool === "circle"
            ? ({ id: "preview", kind: "circle", c: draft, r: distance(draft, previewEnd) } as const)
            : null
      : null;

  return (
    <div
      ref={board}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onKeyUp={(event) => {
        if (event.key === " ") {
          spaceRef.current = false;
          setSpaceDown(false);
        }
      }}
      className="overflow-hidden border border-ink/20 bg-[#161311] text-[#f3eee6] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c4a32]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-2 text-[11px] tracking-[0.16em] uppercase">
        <p>Sheet A-01 · Courtyard study</p>
        <p className="hidden text-white/50 sm:block">Aakaar Associates</p>
      </div>
      <div className="flex flex-col lg:flex-row">
        <div className="flex gap-1 overflow-x-auto border-b border-white/10 p-2 lg:w-28 lg:flex-col lg:border-r lg:border-b-0" role="toolbar" aria-label="Drawing tools">
          {tools.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tool === item.id}
              onClick={() => {
                setTool(item.id);
                changeDraft(null);
                board.current?.focus();
              }}
              className={`flex min-w-[4.5rem] items-center justify-between px-2 py-2 text-left text-[11px] tracking-[0.14em] uppercase lg:w-full ${tool === item.id ? "bg-[#9c4a32] text-[#f3eee6]" : "text-white/70 hover:bg-white/5"}`}
            >
              <span>{item.label}</span>
              <span className="text-[10px] opacity-70">{item.key}</span>
            </button>
          ))}
          <button type="button" onClick={undo} className="px-2 py-2 text-left text-[11px] tracking-[0.14em] text-white/70 uppercase hover:bg-white/5">
            Undo
          </button>
          <button
            type="button"
            onClick={() => {
              setShapes((current) => {
                historyRef.current.push(current);
                return SEED;
              });
              changeDraft(null);
            }}
            className="px-2 py-2 text-left text-[11px] tracking-[0.14em] text-white/70 uppercase hover:bg-white/5"
          >
            Reset
          </button>
        </div>
        <div className="min-w-0 flex-1">
          <div
            ref={viewport}
            data-lenis-prevent-wheel
            role="application"
            aria-label="Drawing sheet"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={() => setCursor(null)}
            onContextMenu={(event) => {
              event.preventDefault();
              changeDraft(null);
            }}
            className={`relative h-[min(70vw,34rem)] min-h-[22rem] touch-none overflow-hidden ${tool === "pan" || spaceDown ? "cursor-grab" : "cursor-none"}`}
          >
            <svg className="h-full w-full" aria-hidden="true">
              <defs>
                <pattern id={gridId} width={GRID} height={GRID} patternUnits="userSpaceOnUse">
                  <path d={`M ${GRID} 0 L 0 0 0 ${GRID}`} fill="none" stroke="rgba(243,238,230,0.16)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                </pattern>
              </defs>
              <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`}>
                <rect x={-2000} y={-2000} width={4000} height={4000} fill={`url(#${gridId})`} />
                {shapes.map((shape) => (
                  <Geometry key={shape.id} shape={shape} />
                ))}
                <text x="160" y="128" textAnchor="middle" fill="rgba(243,238,230,0.45)" fontSize="11" style={{ fontFamily: "var(--font-outfit), sans-serif" }}>
                  COURT
                </text>
                {preview ? <Geometry shape={preview} preview /> : null}
              </g>
            </svg>
            {cursor && tool !== "pan" ? (
              <>
                <span className="pointer-events-none absolute right-0 left-0 h-px bg-[#f3eee6]/45" style={{ top: cursor.sy }} />
                <span className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#f3eee6]/45" style={{ left: cursor.sx }} />
                <span
                  className="pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 border border-[#f3eee6]/80"
                  style={{ left: cursor.sx, top: cursor.sy }}
                />
              </>
            ) : null}
            {cursor && preview ? (
              <span
                className="pointer-events-none absolute bg-[#161311]/80 px-1.5 py-0.5 text-[11px] tracking-[0.08em] text-[#f3eee6]"
                style={{ left: cursor.sx + 14, top: cursor.sy + 14 }}
              >
                {measure(tool, draft ?? cursor.world, cursor.world)}
              </span>
            ) : null}
            <div className="pointer-events-none absolute right-3 bottom-3 border border-white/15 px-3 py-2 text-[10px] leading-relaxed tracking-[0.16em] uppercase">
              <p>Aakaar Associates</p>
              <p className="text-white/50">New Delhi · Not to scale</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 px-3 py-2 text-[11px] tracking-[0.12em] uppercase">
            <button type="button" aria-pressed={ortho} onClick={() => setOrtho((value) => !value)} className={ortho ? "text-[#e7b39a]" : "text-white/40"}>
              Ortho
            </button>
            <button type="button" aria-pressed={gridSnap} onClick={() => setGridSnap((value) => !value)} className={gridSnap ? "text-[#e7b39a]" : "text-white/40"}>
              Snap
            </button>
            <p className="text-white/55">
              {cursor ? `${Math.round(cursor.world.x)}, ${Math.round(cursor.world.y)}` : "—, —"}
            </p>
            <p className="min-w-0 flex-1 text-white/80">{promptFor(tool, Boolean(draft))}</p>
          </div>
          <form
            className="flex items-center gap-2 border-t border-white/10 px-3 py-2"
            onSubmit={(event) => {
              event.preventDefault();
              runCommand(command);
            }}
          >
            <label htmlFor="sheet-command" className="text-[11px] tracking-[0.14em] text-white/50 uppercase">
              Command
            </label>
            <input
              id="sheet-command"
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              autoComplete="off"
              spellCheck={false}
              placeholder="LINE, RECTANG, CIRCLE, ERASE, UNDO"
              className="w-full bg-transparent font-mono text-[13px] tracking-wide text-[#f3eee6] uppercase outline-none placeholder:text-white/25 placeholder:normal-case"
            />
          </form>
          {notice ? <p className="px-3 pb-2 text-[12px] text-[#e7b39a]">{notice}</p> : null}
        </div>
      </div>
    </div>
  );
}

function Geometry({ shape, preview = false }: { shape: Shape; preview?: boolean }) {
  const stroke = preview ? "#e7b39a" : "#f3eee6";
  const shared = { fill: "none", stroke, strokeWidth: 1.35, vectorEffect: "non-scaling-stroke" as const };
  if (shape.kind === "line") {
    return <line x1={shape.a.x} y1={shape.a.y} x2={shape.b.x} y2={shape.b.y} {...shared} />;
  }
  if (shape.kind === "rect") {
    const x = Math.min(shape.a.x, shape.b.x);
    const y = Math.min(shape.a.y, shape.b.y);
    return <rect x={x} y={y} width={Math.abs(shape.b.x - shape.a.x)} height={Math.abs(shape.b.y - shape.a.y)} {...shared} />;
  }
  return <circle cx={shape.c.x} cy={shape.c.y} r={shape.r} {...shared} />;
}
