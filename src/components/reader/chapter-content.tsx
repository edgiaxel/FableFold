"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { DiagramBlock, DocumentCardBlock } from "@/components/reader/interactive-blocks";
import type { InlineNode, ReaderBlock } from "@/lib/reader/blocks";
import {
  DEFAULT_ACTIVE_SCENE,
  getSpeakerAccentIndex,
  inferAtmosphereFromMood,
  inferMoodFromHeading,
  type ActiveSceneState,
  type SceneEffect,
  type SceneMood,
} from "@/lib/reader/immersive";
import type { ReadingModeChoice } from "@/lib/types/database";
import { cn } from "@/lib/utils";

function InlineNodes({ nodes }: { nodes: InlineNode[] }) {
  return (
    <>
      {nodes.map((node, idx) => {
        switch (node.type) {
          case "text":
            return <Fragment key={idx}>{node.value}</Fragment>;
          case "emphasis":
            return (
              <em key={idx}>
                <InlineNodes nodes={node.children} />
              </em>
            );
          case "strong":
            return (
              <strong key={idx} className="font-semibold">
                <InlineNodes nodes={node.children} />
              </strong>
            );
          case "delete":
            return (
              <del key={idx}>
                <InlineNodes nodes={node.children} />
              </del>
            );
          case "code":
            return (
              <code
                key={idx}
                className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[0.88em]"
              >
                {node.value}
              </code>
            );
          case "break":
            return <br key={idx} />;
          case "link":
            return (
              <a
                key={idx}
                href={node.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--accent-text)] underline-offset-4 hover:text-[var(--accent-text)]"
              >
                <InlineNodes nodes={node.children} />
              </a>
            );
          case "image":
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={idx}
                src={node.url}
                alt={node.alt}
                width={800}
                height={500}
                loading="lazy"
                className="my-4 h-auto max-w-full rounded-md border border-[var(--border-subtle)]"
              />
            );
        }
      })}
    </>
  );
}

function getInlinePlainText(nodes: InlineNode[]): string {
  return nodes
    .map((n) => {
      if (n.type === "text" || n.type === "code") return n.value;
      if ("children" in n) return getInlinePlainText(n.children);
      return "";
    })
    .join("");
}

interface ChapterContentProps {
  blocks: ReaderBlock[];
  highlightedBlockIndex: number | null;
  readingMode?: ReadingModeChoice;
  speakerAccentMap?: Record<string, number>;
  disableScrollReveal?: boolean;
  onActiveMoodChange?: (mood: SceneMood) => void;
  onActiveSceneChange?: (scene: ActiveSceneState) => void;
  onTriggerEffect?: (effect: SceneEffect) => void;
}

export function ChapterContent({
  blocks,
  highlightedBlockIndex,
  readingMode = "classic",
  speakerAccentMap,
  disableScrollReveal = false,
  onActiveMoodChange,
  onActiveSceneChange,
  onTriggerEffect,
}: ChapterContentProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggeredEffectsRef = useRef<Set<number>>(new Set());
  const isImmersive = readingMode === "immersive";

  // Reset one-shot triggers if chapter blocks change
  useEffect(() => {
    triggeredEffectsRef.current.clear();
  }, [blocks]);

  // Smooth scroll-reveal, active scene-mood tracking, and one-shot cue triggers in Immersive Mode
  useEffect(() => {
    const container = rootRef.current;
    if (!container) {
      return;
    }

    const blockEls = Array.from(
      container.querySelectorAll<HTMLElement>("[data-block-index]"),
    );

    if (!isImmersive || disableScrollReveal) {
      for (const el of blockEls) {
        el.classList.remove("immersive-reveal", "immersive-reveal-visible");
      }
      if (!isImmersive) {
        onActiveMoodChange?.("default");
        onActiveSceneChange?.(DEFAULT_ACTIVE_SCENE);
      }
      return;
    }

    const viewportH = window.innerHeight || 800;

    // Immediately keep above-the-fold, already-scrolled, and highlighted blocks visible (zero LCP delay)
    for (const el of blockEls) {
      const idx = Number(el.dataset.blockIndex ?? "-1");
      const rect = el.getBoundingClientRect();
      el.classList.add("immersive-reveal");
      if (rect.top <= viewportH * 1.05 || idx === highlightedBlockIndex) {
        el.classList.add("immersive-reveal-visible");
      } else {
        el.classList.remove("immersive-reveal-visible");
      }
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            target.classList.add("immersive-reveal-visible");
            revealObserver.unobserve(target);
          }
        }
      },
      { rootMargin: "0px 0px -3% 0px", threshold: 0.04 },
    );

    for (const el of blockEls) {
      if (!el.classList.contains("immersive-reveal-visible")) {
        revealObserver.observe(el);
      }
    }

    // Track active scene mood, atmosphere, live map focus & one-shot effects without blocking rapid scrolling
    const moodEls = blockEls.filter((el) => el.dataset.sceneMood || el.dataset.sceneJson);
    let lastSignature = "";

    const parseElScene = (el: HTMLElement): ActiveSceneState | null => {
      if (el.dataset.sceneJson) {
        try {
          return JSON.parse(el.dataset.sceneJson) as ActiveSceneState;
        } catch {
          // ignore malformed dataset JSON
        }
      }
      const mood = (el.dataset.sceneMood as SceneMood | undefined) ?? "default";
      return {
        mood,
        atmosphere: inferAtmosphereFromMood(mood),
        tension: 0,
      };
    };

    const updateMoodFromScroll = () => {
      if (moodEls.length === 0) {
        return;
      }
      const triggerY = Math.min(260, Math.round((window.innerHeight || 800) * 0.35));
      let active: ActiveSceneState = parseElScene(moodEls[0]) ?? DEFAULT_ACTIVE_SCENE;
      for (const el of moodEls) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          const parsed = parseElScene(el);
          if (parsed) {
            active = parsed;
          }
        } else {
          break;
        }
      }
      const signature = JSON.stringify(active);
      if (signature !== lastSignature) {
        lastSignature = signature;
        onActiveMoodChange?.(active.mood);
        onActiveSceneChange?.(active);
      }
    };

    updateMoodFromScroll();

    const effectEls = blockEls.filter(
      (el) => el.dataset.sceneEffect && el.dataset.sceneEffect !== "none",
    );

    const effectObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          const target = entry.target as HTMLElement;
          const idx = Number(target.dataset.blockIndex ?? "-1");
          const effect = target.dataset.sceneEffect as SceneEffect | undefined;
          if (idx >= 0 && effect && effect !== "none" && !triggeredEffectsRef.current.has(idx)) {
            triggeredEffectsRef.current.add(idx);
            onTriggerEffect?.(effect);
          }
        }
      },
      { rootMargin: "-15% 0px -25% 0px", threshold: 0.2 },
    );

    for (const el of effectEls) {
      effectObserver.observe(el);
    }

    window.addEventListener("scroll", updateMoodFromScroll, { passive: true });
    return () => {
      revealObserver.disconnect();
      effectObserver.disconnect();
      window.removeEventListener("scroll", updateMoodFromScroll);
    };
  }, [
    isImmersive,
    disableScrollReveal,
    blocks,
    highlightedBlockIndex,
    onActiveMoodChange,
    onActiveSceneChange,
    onTriggerEffect,
  ]);

  return (
    <div ref={rootRef}>
      {blocks.map((block) => {
        const isHighlighted = highlightedBlockIndex === block.index;
        const highlightClass = isHighlighted ? "reader-block-highlighted" : "";

        switch (block.type) {
          case "heading": {
            if (block.isSceneHeading) {
              const inferredMood = inferMoodFromHeading(getInlinePlainText(block.children));
              return (
                <h3
                  key={block.index}
                  data-block-index={block.index}
                  data-scene-mood={inferredMood !== "default" ? inferredMood : undefined}
                  className={cn("reader-block reader-scene-heading", highlightClass)}
                >
                  <InlineNodes nodes={block.children} />
                </h3>
              );
            }

            if (block.level <= 2) {
              return (
                <h2
                  key={block.index}
                  data-block-index={block.index}
                  className={cn("reader-block reader-heading text-2xl", highlightClass)}
                >
                  <InlineNodes nodes={block.children} />
                </h2>
              );
            }

            return (
              <h3
                key={block.index}
                data-block-index={block.index}
                className={cn("reader-block reader-heading text-xl", highlightClass)}
              >
                <InlineNodes nodes={block.children} />
              </h3>
            );
          }

          case "dialogue": {
            const accentIdx =
              speakerAccentMap?.[block.speaker.trim().toLowerCase()] ??
              getSpeakerAccentIndex(block.speaker);
            const speakerStyle = isImmersive
              ? ({ "--speaker-color": `var(--speaker-accent-${accentIdx})` } as CSSProperties)
              : undefined;

            return (
              <p
                key={block.index}
                data-block-index={block.index}
                style={speakerStyle}
                className={cn(
                  "reader-block reader-dialogue",
                  isImmersive && "reader-dialogue-immersive",
                  highlightClass,
                )}
              >
                <span className="reader-speaker">{block.speaker}:</span>
                <InlineNodes nodes={block.children} />
              </p>
            );
          }

          case "action":
            return (
              <p
                key={block.index}
                data-block-index={block.index}
                className={cn("reader-block reader-action", highlightClass)}
              >
                <InlineNodes nodes={block.children} />
              </p>
            );

          case "narration":
            return (
              <p
                key={block.index}
                data-block-index={block.index}
                className={cn("reader-block", highlightClass)}
              >
                <InlineNodes nodes={block.children} />
              </p>
            );

          case "blockquote":
            return (
              <blockquote
                key={block.index}
                data-block-index={block.index}
                className={cn("reader-block reader-blockquote space-y-3", highlightClass)}
              >
                {block.blocks.map((para, pIdx) => (
                  <p key={pIdx}>
                    <InlineNodes nodes={para} />
                  </p>
                ))}
              </blockquote>
            );

          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag
                key={block.index}
                data-block-index={block.index}
                className={cn(
                  "reader-block space-y-2 pl-6",
                  block.ordered ? "list-decimal" : "list-disc",
                  highlightClass,
                )}
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <InlineNodes nodes={item} />
                  </li>
                ))}
              </ListTag>
            );
          }

          case "code":
            return (
              <pre
                key={block.index}
                data-block-index={block.index}
                className={cn(
                  "reader-block overflow-x-auto rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm",
                  highlightClass,
                )}
              >
                <code>{block.value}</code>
              </pre>
            );

          case "scene": {
            const scenePayload: ActiveSceneState = {
              mood: block.mood,
              atmosphere: block.atmosphere,
              tension: block.tension,
              label: block.label,
              locationId: block.locationId,
              floorId: block.floorId,
              activeCharacters: block.activeCharacters,
              characterPositions: block.characterPositions,
            };
            const serializedScene = JSON.stringify(scenePayload);
            return isImmersive && block.label ? (
              <div
                key={block.index}
                data-block-index={block.index}
                data-scene-mood={block.mood}
                data-scene-effect={block.effect}
                data-scene-json={serializedScene}
                className="my-5 flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-wider text-[var(--accent-text)]"
              >
                <span className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
                <span>{block.label}</span>
                <span className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
              </div>
            ) : (
              <span
                key={block.index}
                data-block-index={block.index}
                data-scene-mood={block.mood}
                data-scene-effect={block.effect}
                data-scene-json={serializedScene}
                aria-hidden="true"
                className="block h-0 overflow-hidden"
              />
            );
          }

          case "document":
            return (
              <DocumentCardBlock
                key={block.index}
                blockIndex={block.index}
                title={block.title}
                subtitle={block.subtitle}
                seal={block.seal}
                date={block.date}
                lines={block.lines}
                readingMode={readingMode}
                className={highlightClass}
              />
            );

          case "diagram":
            return (
              <DiagramBlock
                key={block.index}
                blockIndex={block.index}
                title={block.title}
                caption={block.caption}
                kind={block.kind}
                nodes={block.nodes}
                links={block.links}
                readingMode={readingMode}
                className={highlightClass}
              />
            );

          case "break":
            return (
              <div
                key={block.index}
                data-block-index={block.index}
                role="separator"
                aria-label="Scene break"
                className={cn("reader-break", highlightClass)}
              >
                * * *
              </div>
            );
        }
      })}
    </div>
  );
}
