"use client";

import { useState } from "react";
import type { DiagramLink, DiagramNode } from "@/lib/reader/blocks";
import type { ReadingModeChoice } from "@/lib/types/database";
import { cn } from "@/lib/utils";

interface DocumentCardBlockProps {
  blockIndex: number;
  title: string;
  subtitle?: string;
  seal?: string;
  date?: string;
  lines: string[];
  readingMode: ReadingModeChoice;
  className?: string;
}

export function DocumentCardBlock({
  blockIndex,
  title,
  subtitle,
  seal,
  date,
  lines,
  readingMode,
  className,
}: DocumentCardBlockProps) {
  const [expanded, setExpanded] = useState(true);

  if (readingMode === "classic") {
    return (
      <blockquote
        data-block-index={blockIndex}
        className={cn("reader-block reader-blockquote space-y-2.5", className)}
      >
        <p className="font-semibold not-italic text-[var(--text-primary)]">
          {title}
          {date ? ` (${date})` : ""}
        </p>
        {lines.map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </blockquote>
    );
  }

  return (
    <aside
      data-block-index={blockIndex}
      aria-label={`Document: ${title}`}
      className={cn(
        "reader-block my-6 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 sm:p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {seal ? (
              <span className="inline-flex items-center rounded-sm bg-[var(--accent-solid)] px-2 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-on-solid)]">
                {seal}
              </span>
            ) : null}
            {date ? (
              <span className="font-sans text-xs font-medium text-[var(--text-muted)]">
                {date}
              </span>
            ) : null}
          </div>
          <h4 className="mt-2 font-serif text-lg font-semibold text-[var(--text-primary)]">
            {title}
          </h4>
          {subtitle ? (
            <p className="mt-0.5 font-sans text-xs text-[var(--text-secondary)]">
              {subtitle}
            </p>
          ) : null}
        </div>

        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-sans text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)]"
        >
          {expanded ? "Fold letter" : "Open letter"}
        </button>
      </div>

      {expanded ? (
        <div className="mt-3.5 space-y-2.5 border-t border-[var(--border-subtle)] pt-3.5 font-serif text-[0.95em] leading-relaxed text-[var(--text-primary)]">
          {lines.map((line, idx) => (
            <p key={idx} className="italic">
              {line}
            </p>
          ))}
        </div>
      ) : null}
    </aside>
  );
}

interface DiagramBlockProps {
  blockIndex: number;
  title: string;
  caption?: string;
  kind: "tactical" | "timeline" | "flow";
  nodes: DiagramNode[];
  links: DiagramLink[];
  readingMode: ReadingModeChoice;
  className?: string;
}

export function DiagramBlock({
  blockIndex,
  title,
  caption,
  kind,
  nodes,
  links,
  readingMode,
  className,
}: DiagramBlockProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");

  if (readingMode === "classic") {
    return (
      <aside
        data-block-index={blockIndex}
        aria-label={title}
        className={cn(
          "reader-block rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 font-sans text-sm text-[var(--text-secondary)]",
          className,
        )}
      >
        <p className="font-semibold text-[var(--text-primary)]">{title}</p>
        {caption ? <p className="mt-1 text-xs text-[var(--text-muted)]">{caption}</p> : null}
        <ul className="mt-2.5 space-y-1.5 pl-4 text-xs leading-relaxed list-disc">
          {nodes.map((node) => (
            <li key={node.id}>
              <span className="font-medium text-[var(--text-primary)]">{node.label}</span>
              {node.detail ? `: ${node.detail}` : ""}
            </li>
          ))}
        </ul>
      </aside>
    );
  }

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  if (kind === "timeline" || kind === "flow") {
    return (
      <section
        data-block-index={blockIndex}
        aria-label={title}
        className={cn(
          "reader-block my-6 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 sm:p-5 font-sans",
          className,
        )}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
            {title}
          </h4>
          <span className="text-xs font-medium text-[var(--accent-text)]">
            Tap any step to inspect
          </span>
        </div>
        {caption ? (
          <p className="mt-1 text-xs text-[var(--text-secondary)]">{caption}</p>
        ) : null}

        <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {nodes.map((node, idx) => {
            const active = selectedNode?.id === node.id;
            return (
              <li key={node.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(node.id)}
                  className={cn(
                    "flex h-full min-h-[48px] w-full flex-col items-start rounded-md border p-3 text-left transition-colors",
                    active
                      ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                  )}
                >
                  <span
                    className={cn(
                      "text-[11px] font-semibold uppercase tracking-wider",
                      active ? "opacity-90" : "text-[var(--accent-text)]",
                    )}
                  >
                    {node.kind ?? `Step ${idx + 1}`}
                  </span>
                  <span className="mt-1 text-sm font-medium leading-snug">
                    {node.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {selectedNode ? (
          <div
            aria-live="polite"
            className="mt-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              {selectedNode.kind ?? "Detail"} · {selectedNode.label}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
              {selectedNode.detail ?? "Key moment recorded in sequence."}
            </p>
          </div>
        ) : null}
      </section>
    );
  }

  return (
    <section
      data-block-index={blockIndex}
      aria-label={title}
      className={cn(
        "reader-block my-6 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 sm:p-5 font-sans",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
          {title}
        </h4>
        <span className="text-xs font-medium text-[var(--accent-text)]">
          Select a marker
        </span>
      </div>
      {caption ? (
        <p className="mt-1 text-xs text-[var(--text-secondary)]">{caption}</p>
      ) : null}

      <div className="mt-4 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)]">
        <svg
          viewBox="0 0 100 62"
          className="h-52 w-full sm:h-64"
          role="img"
          aria-label={caption ? `${title}: ${caption}` : title}
        >
          {/* Subtle coordinate framing without decorative grid clutter */}
          <rect
            x="2"
            y="2"
            width="96"
            height="58"
            rx="2"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="0.4"
          />

          {links.map((link, idx) => {
            const fromNode = nodeMap.get(link.from);
            const toNode = nodeMap.get(link.to);
            if (!fromNode || !toNode) {
              return null;
            }
            const highlighted =
              selectedNode &&
              (link.from === selectedNode.id || link.to === selectedNode.id);
            const midX = (fromNode.x + toNode.x) / 2;
            const midY = (fromNode.y + toNode.y) / 2;

            return (
              <g key={`${link.from}-${link.to}-${idx}`}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y * 0.62}
                  x2={toNode.x}
                  y2={toNode.y * 0.62}
                  stroke={highlighted ? "var(--accent-solid)" : "var(--border-strong)"}
                  strokeWidth={highlighted ? 0.7 : 0.45}
                  strokeDasharray={link.dashed ? "1.6 1.4" : undefined}
                />
                {link.label ? (
                  <text
                    x={midX}
                    y={midY * 0.62 - 1.2}
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize="2.5"
                    fontWeight="500"
                  >
                    {link.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {nodes.map((node) => {
            const cy = node.y * 0.62;
            const active = selectedNode?.id === node.id;
            const isHazard = node.kind === "hazard" || node.kind === "unknown";
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}${node.detail ? `: ${node.detail}` : ""}`}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                {active ? (
                  <circle
                    cx={node.x}
                    cy={cy}
                    r="4.2"
                    fill="none"
                    stroke="var(--accent-solid)"
                    strokeWidth="0.55"
                  />
                ) : null}
                <circle
                  cx={node.x}
                  cy={cy}
                  r="2.4"
                  fill={
                    active
                      ? "var(--accent-solid)"
                      : isHazard
                        ? "var(--text-secondary)"
                        : "var(--bg-elevated)"
                  }
                  stroke={isHazard ? "var(--text-primary)" : "var(--accent-solid)"}
                  strokeWidth="0.7"
                />
                <text
                  x={node.x}
                  y={cy + 5.6}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="2.8"
                  fontWeight={active ? "700" : "500"}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Keyboard & small-screen pill selector */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {nodes.map((node) => {
          const active = selectedNode?.id === node.id;
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedId(node.id)}
              className={cn(
                "min-h-[44px] rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                active
                  ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
              )}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {selectedNode ? (
        <div
          aria-live="polite"
          className="mt-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            {selectedNode.label}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
            {selectedNode.detail ?? "Position shown at this moment in the scene."}
          </p>
        </div>
      ) : null}
    </section>
  );
}
