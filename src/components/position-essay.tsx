import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { EssayBlock } from "@/lib/position-essay";

const linkClass =
  "break-words text-[var(--color-primary-soft)] underline-offset-2 hover:underline";

function EssayLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/bible/")) {
    const slug = href.slice("/bible/".length).split(/[?#]/)[0] ?? "";
    if (slug) {
      return (
        <Link to="/bible/$slug" params={{ slug }} className={linkClass}>
          {children}
        </Link>
      );
    }
  }
  if (href.startsWith("/info/")) {
    const slug = href.slice("/info/".length).split(/[?#]/)[0] ?? "";
    if (slug && slug !== "forgetting-on-purpose") {
      return (
        <Link to="/info/$slug" params={{ slug }} className={linkClass}>
          {children}
        </Link>
      );
    }
  }
  if (href === "/info") {
    return (
      <Link to="/info" className={linkClass}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http://") || href.startsWith("https://");
  return (
    <a
      href={href}
      className={linkClass}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let key = 0;
  let i = 0;

  while (i < text.length) {
    if (text.startsWith("**", i)) {
      const end = text.indexOf("**", i + 2);
      if (end !== -1) {
        out.push(
          <strong key={key++} className="font-medium text-[var(--color-fg)]">
            {inline(text.slice(i + 2, end))}
          </strong>,
        );
        i = end + 2;
        continue;
      }
    }

    if (text[i] === "[") {
      const match = /^\[([^\]]+)\]\(([^)\s]+)\)/.exec(text.slice(i));
      if (match) {
        out.push(
          <EssayLink key={key++} href={match[2]}>
            {inline(match[1])}
          </EssayLink>,
        );
        i += match[0].length;
        continue;
      }
    }

    if (text.startsWith("<http://", i) || text.startsWith("<https://", i)) {
      const end = text.indexOf(">", i);
      if (end !== -1) {
        const url = text.slice(i + 1, end);
        out.push(
          <EssayLink key={key++} href={url}>
            {url}
          </EssayLink>,
        );
        i = end + 1;
        continue;
      }
    }

    if (text[i] === "*" && text[i + 1] !== "*") {
      const end = text.indexOf("*", i + 1);
      if (end !== -1) {
        out.push(
          <em key={key++} className="italic text-[var(--color-primary-soft)]">
            {inline(text.slice(i + 1, end))}
          </em>,
        );
        i = end + 1;
        continue;
      }
    }

    const next = nextSpecial(text, i + 1);
    out.push(text.slice(i, next));
    i = next;
  }

  return out;
}

function nextSpecial(text: string, from: number): number {
  const spots = ["**", "[", "<http://", "<https://", "*"]
    .map((token) => text.indexOf(token, from))
    .filter((index) => index >= 0);
  return spots.length ? Math.min(...spots) : text.length;
}

function Quote({ paragraphs }: { paragraphs: string[] }) {
  return (
    <blockquote className="border-l-2 border-[var(--color-primary)] py-1 pl-4">
      {paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          className="font-display text-xl leading-relaxed text-[var(--color-primary-soft)] [&:not(:first-child)]:mt-3"
        >
          {inline(paragraph)}
        </p>
      ))}
    </blockquote>
  );
}

export function PositionBanner({ paragraphs }: { paragraphs: string[] }) {
  return (
    <aside className="rounded-[var(--radius-xl)] border border-[var(--color-gold)]/50 bg-[color-mix(in_oklab,var(--color-gold)_8%,var(--color-surface))] px-5 py-4 sm:px-6">
      {paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          className="leading-relaxed text-[var(--color-fg)] [&:not(:first-child)]:mt-2"
        >
          {inline(paragraph)}
        </p>
      ))}
    </aside>
  );
}

function BlockView({ block }: { block: EssayBlock }) {
  if (block.kind === "hr") {
    return <hr className="border-0 border-t border-[var(--color-border)]" />;
  }
  if (block.kind === "h") {
    const className =
      block.level === 2
        ? "pt-4 font-display text-2xl text-[var(--color-fg)]"
        : block.level === 3
          ? "pt-2 font-display text-xl text-[var(--color-primary-soft)]"
          : "pt-1 font-display text-lg text-[var(--color-gold)]";
    if (block.level === 2) return <h2 className={className}>{inline(block.text)}</h2>;
    if (block.level === 3) return <h3 className={className}>{inline(block.text)}</h3>;
    return <h4 className={className}>{inline(block.text)}</h4>;
  }
  if (block.kind === "ul" || block.kind === "ol") {
    const ListTag = block.kind === "ol" ? "ol" : "ul";
    return (
      <ListTag
        className={
          block.kind === "ol"
            ? "list-decimal space-y-3 pl-5 text-[var(--color-muted)]"
            : "list-disc space-y-3 pl-5 text-[var(--color-muted)]"
        }
      >
        {block.items.map((item) => (
          <li key={item} className="leading-relaxed">
            {inline(item)}
          </li>
        ))}
      </ListTag>
    );
  }
  if (block.kind === "quote") return <Quote paragraphs={block.paragraphs} />;
  return <p className="leading-relaxed text-[var(--color-muted)]">{inline(block.text)}</p>;
}

export function PositionBody({ blocks }: { blocks: EssayBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </div>
  );
}
