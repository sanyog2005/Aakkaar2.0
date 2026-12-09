"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { projects, typologies, type Project, type Typology } from "@/content/projects";

type Filter = "All" | Typology;

type Row =
  | { kind: "feature"; project: Project; index: number }
  | { kind: "pair"; items: { project: Project; index: number }[] };

function rowsOf(items: Project[]): Row[] {
  const rows: Row[] = [];
  let index = 0;
  let wantFeature = true;

  while (index < items.length) {
    const remaining = items.length - index;
    if (wantFeature || remaining === 1) {
      rows.push({ kind: "feature", project: items[index], index });
      index += 1;
      wantFeature = false;
    } else {
      rows.push({
        kind: "pair",
        items: items.slice(index, index + 2).map((project, offset) => ({
          project,
          index: index + offset,
        })),
      });
      index += 2;
      wantFeature = true;
    }
  }

  return rows;
}

export function WorkIndex() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.typology === filter)),
    [filter],
  );
  const rows = rowsOf(visible);
  const filters: Filter[] = ["All", ...typologies];

  return (
    <div className="frame pb-24">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by typology">
        {filters.map((item) => {
          const selected = item === filter;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(item)}
              className={`border px-4 py-2 text-[11px] tracking-[0.18em] uppercase transition-colors ${
                selected ? "border-ink bg-ink text-paper" : "border-line text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      {visible.length === 0 ? (
        <p className="mt-16 text-muted">No studies in this typology yet.</p>
      ) : (
        <div className="mt-14 space-y-16 md:space-y-24">
          {rows.map((row) =>
            row.kind === "feature" ? (
              <ProjectCard key={row.project.slug} project={row.project} index={row.index} layout="feature" />
            ) : (
              <div key={row.items.map((item) => item.project.slug).join("-")} className="grid gap-x-8 gap-y-14 md:grid-cols-2">
                {row.items.map((item) => (
                  <ProjectCard key={item.project.slug} project={item.project} index={item.index} layout="compact" />
                ))}
              </div>
            ),
          )}
        </div>
      )}
    </div>
  );
}
