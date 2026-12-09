import { Fragment } from "react";
import type { InlineNode, ReaderBlock } from "@/lib/reader/blocks";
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

interface ChapterContentProps {
  blocks: ReaderBlock[];
  highlightedBlockIndex: number | null;
}

export function ChapterContent({
  blocks,
  highlightedBlockIndex,
}: ChapterContentProps) {
  return (
    <div>
      {blocks.map((block) => {
        const isHighlighted = highlightedBlockIndex === block.index;
        const highlightClass = isHighlighted ? "reader-block-highlighted" : "";

        switch (block.type) {
          case "heading": {
            if (block.isSceneHeading) {
              return (
                <h3
                  key={block.index}
                  data-block-index={block.index}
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

          case "dialogue":
            return (
              <p
                key={block.index}
                data-block-index={block.index}
                className={cn("reader-block reader-dialogue", highlightClass)}
              >
                <span className="reader-speaker">{block.speaker}:</span>
                <InlineNodes nodes={block.children} />
              </p>
            );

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

          case "break":
            return (
              <div
                key={block.index}
                role="separator"
                data-block-index={block.index}
                className={cn("reader-block reader-break", highlightClass)}
              >
                <span aria-hidden="true">***</span>
              </div>
            );
        }
      })}
    </div>
  );
}
