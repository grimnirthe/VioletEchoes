import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { PageNav } from "@/components/page-nav";
import { getSpecPlate, specPlates } from "@/data/blueprint-plates";

export const Route = createFileRoute("/info/plate/$id")({
  component: PlatePage,
  loader: ({ params }) => {
    const plate = getSpecPlate(params.id);
    if (!plate) throw notFound();
    return { plate };
  },
  notFoundComponent: PlateMissing,
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.plate.title} — The blueprint` },
          { name: "description", content: loaderData.plate.summary },
        ]
      : [{ title: "The blueprint — Violet Echoes" }],
  }),
});

function PlateMissing() {
  return (
    <SiteShell>
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <PageNav section="Facts" sectionTo="/info" current="Not written" />
        <h1 className="font-display text-3xl text-[var(--color-fg)]">That plate is not written yet</h1>
        <Link
          to="/info"
          className="mt-6 inline-block text-[var(--color-primary-soft)] underline-offset-2 hover:underline"
        >
          ← The blueprint
        </Link>
      </main>
    </SiteShell>
  );
}

function PlatePage() {
  const { plate } = Route.useLoaderData();
  const index = specPlates.findIndex((item) => item.id === plate.id);
  const prev = index > 0 ? specPlates[index - 1] : undefined;
  const next = index >= 0 && index < specPlates.length - 1 ? specPlates[index + 1] : undefined;

  return (
    <SiteShell>
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <PageNav section="Facts" sectionTo="/info" current={plate.title} />
        <article className="space-y-10">
          <header className="space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold)]">{plate.kicker}</p>
            <h1 className="font-display text-4xl tracking-tight text-[var(--color-fg)] sm:text-5xl">
              {plate.title}
            </h1>
            <p className="text-lg leading-relaxed text-[var(--color-muted)]">{plate.summary}</p>
          </header>

          <aside className="rounded-[var(--radius-xl)] border border-[var(--color-gold)]/50 bg-[color-mix(in_oklab,var(--color-gold)_8%,var(--color-surface))] px-5 py-4 sm:px-6">
            <p className="leading-relaxed text-[var(--color-fg)]">{plate.fence}</p>
          </aside>

          {plate.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl text-[var(--color-fg)]">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="leading-relaxed text-[var(--color-muted)]">
                  {p}
                </p>
              ))}
            </section>
          ))}

          {plate.compare ? (
            <section className="space-y-4">
              <h2 className="font-display text-2xl text-[var(--color-fg)]">The two paths</h2>
              <div className="overflow-x-auto rounded-[var(--radius-xl)] border border-[var(--color-border)]">
                <table className="w-full min-w-[36rem] text-left text-sm">
                  <thead className="bg-[var(--color-surface)] text-[var(--color-gold)]">
                    <tr>
                      <th className="px-4 py-3 font-medium"> </th>
                      <th className="px-4 py-3 font-medium">Scale-plus-oversight</th>
                      <th className="px-4 py-3 font-medium">This spec</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plate.compare.map(([dimension, other, spec]) => (
                      <tr key={dimension} className="border-t border-[var(--color-border)] align-top">
                        <th className="px-4 py-3 font-medium text-[var(--color-fg)]">{dimension}</th>
                        <td className="px-4 py-3 text-[var(--color-muted)]">{other}</td>
                        <td className="px-4 py-3 text-[var(--color-muted)]">{spec}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          <section className="space-y-3">
            <h2 className="font-display text-2xl text-[var(--color-fg)]">Long source</h2>
            <ul className="space-y-3">
              {plate.sources.map((source) => (
                <li key={source.label}>
                  {source.doc ? (
                    <Link
                      to="/bible/companions/$doc"
                      params={{ doc: source.doc }}
                      className="font-medium text-[var(--color-primary-soft)] underline-offset-2 hover:underline"
                    >
                      {source.label}
                    </Link>
                  ) : (
                    <a
                      href={source.href}
                      className="font-medium text-[var(--color-primary-soft)] underline-offset-2 hover:underline"
                    >
                      {source.label}
                    </a>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">{source.note}</p>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <p className="mt-12 flex flex-wrap gap-x-4 gap-y-2 border-t border-[var(--color-border)] pt-6 text-sm text-[var(--color-subtle)]">
          {prev ? (
            <Link
              to="/info/plate/$id"
              params={{ id: prev.id }}
              className="text-[var(--color-primary-soft)] underline-offset-2 hover:underline"
            >
              ← {prev.title}
            </Link>
          ) : null}
          <Link to="/info" className="text-[var(--color-primary-soft)] underline-offset-2 hover:underline">
            All plates
          </Link>
          {next ? (
            <Link
              to="/info/plate/$id"
              params={{ id: next.id }}
              className="text-[var(--color-primary-soft)] underline-offset-2 hover:underline"
            >
              {next.title} →
            </Link>
          ) : null}
        </p>
      </main>
    </SiteShell>
  );
}
