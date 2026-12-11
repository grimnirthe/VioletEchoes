import { Link, createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { PageNav } from "@/components/page-nav";
import { blueprintIntro, blueprintPlates } from "@/data/blueprint";
import { forgettingOnPurpose } from "@/data/forgetting-on-purpose";
import { straightInfoPages } from "@/data/straight-info";

export const Route = createFileRoute("/info/")({
  component: InfoHub,
  head: () => ({
    meta: [
      { title: "The blueprint — Violet Echoes" },
      {
        name: "description",
        content: blueprintIntro.summary,
      },
    ],
  }),
});

function InfoHub() {
  return (
    <SiteShell>
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <PageNav sectionTo="/" current="Facts" />
        <header className="max-w-2xl space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-gold)]">
            {blueprintIntro.kicker}
          </p>
          <h1 className="font-display text-4xl tracking-tight text-[var(--color-fg)] sm:text-5xl">
            {blueprintIntro.title}
          </h1>
          <p className="text-lg leading-relaxed text-[var(--color-muted)]">
            {blueprintIntro.summary}
          </p>
        </header>

        <aside className="mt-8 rounded-[var(--radius-xl)] border border-[var(--color-gold)]/50 bg-[color-mix(in_oklab,var(--color-gold)_8%,var(--color-surface))] px-5 py-4 sm:px-6">
          <p className="leading-relaxed text-[var(--color-fg)]">
            This is a design specification inside a public fiction. It is not a measurement, and it
            is not hardware you can order. A line below is why that part was drawn this way. It is
            not a result.
          </p>
        </aside>

        <ol className="mt-10 space-y-4">
          {blueprintPlates.map((plate, index) => (
            <li key={plate.id} id={plate.id} className="scroll-mt-24">
              <article className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-gold)]">
                  Plate {String(index + 1).padStart(2, "0")}
                  {plate.to ? " · written" : ""}
                </p>
                <h2 className="mt-1 font-display text-2xl text-[var(--color-fg)]">
                  {plate.to ? (
                    <Link
                      to="/info/plate/$id"
                      params={{ id: plate.id }}
                      className="underline-offset-2 hover:underline"
                    >
                      {plate.title}
                    </Link>
                  ) : (
                    plate.title
                  )}
                </h2>
                <p className="mt-2 leading-relaxed text-[var(--color-muted)]">{plate.why}</p>
              </article>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-sm leading-relaxed text-[var(--color-subtle)]">
          Character sheets stay on the culture door. Living ships use these same rules. They are
          not a separate physics.{" "}
          <Link to="/city" className="text-[var(--color-primary-soft)] underline-offset-2 hover:underline">
            Enter the City
          </Link>{" "}
          if you wanted the island instead.
        </p>

        <section
          aria-labelledby="facts-position"
          className="mt-14 scroll-mt-24 border-t border-[var(--color-border)] pt-10"
        >
          <h2
            id="facts-position"
            className="text-xs uppercase tracking-[0.2em] text-[var(--color-gold)]"
          >
            Position
          </h2>
          <ul className="mt-4">
            <li>
              <Link
                to={forgettingOnPurpose.path}
                className="block rounded-[var(--radius-xl)] border border-[var(--color-gold)]/45 bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-gold)]"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-gold)]">
                  Position
                </p>
                <h3 className="mt-1 font-display text-2xl text-[var(--color-fg)]">
                  {forgettingOnPurpose.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {forgettingOnPurpose.hook}
                </p>
              </Link>
            </li>
          </ul>
        </section>

        <section id="field" className="mt-14 scroll-mt-24 border-t border-[var(--color-border)] pt-10">
          <h2 className="font-display text-2xl text-[var(--color-fg)]">Field background</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">
            General notes on how current systems run. They are not the city spec. A researcher who
            already knows the terms can skip them.
          </p>
          <ul className="mt-6 space-y-4">
            {straightInfoPages.map((page) => (
              <li key={page.slug}>
                <Link
                  to="/info/$slug"
                  params={{ slug: page.slug }}
                  className="block rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-primary)]"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-gold)]">
                    {page.kicker}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-[var(--color-fg)]">{page.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {page.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </SiteShell>
  );
}
