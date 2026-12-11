import { createFileRoute } from "@tanstack/react-router";
import { PositionBanner, PositionBody } from "@/components/position-essay";
import { PageNav } from "@/components/page-nav";
import { SiteShell } from "@/components/site-shell";
import { forgettingOnPurpose } from "@/data/forgetting-on-purpose";
import source from "@/data/forgetting-on-purpose.md?raw";
import { parsePositionEssay } from "@/lib/position-essay";

const essay = parsePositionEssay(source);

if (essay.title !== forgettingOnPurpose.title || essay.subtitle !== forgettingOnPurpose.hook) {
  throw new Error("Position page title and hook must match the essay.");
}
if (
  source.includes("Notes for Matt") ||
  source.includes("DRAFT ONLY") ||
  source.includes("Remove this whole section")
) {
  throw new Error("Strip the draft notes before shipping the position page.");
}

export const Route = createFileRoute("/info/forgetting-on-purpose")({
  component: ForgettingOnPurposePage,
  head: () => ({
    meta: [
      { title: `${forgettingOnPurpose.title} — Straight Info` },
      { name: "description", content: forgettingOnPurpose.hook },
    ],
  }),
});

function ForgettingOnPurposePage() {
  return (
    <SiteShell>
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <PageNav section="Facts" sectionTo="/info" current={essay.title} />
        <article className="space-y-8">
          <header className="space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold)]">Position</p>
            <h1 className="font-display text-4xl tracking-tight text-[var(--color-fg)] sm:text-5xl">
              {essay.title}
            </h1>
            <p className="text-lg italic leading-relaxed text-[var(--color-primary-soft)]">
              {essay.subtitle}
            </p>
          </header>
          <PositionBanner paragraphs={essay.banner} />
          <PositionBody blocks={essay.body} />
        </article>
      </main>
    </SiteShell>
  );
}
