import { PageHero } from "@/components/sections/PageHero";

export function LegalPage({ title, path, updated, sections }: { title: string; path: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" crumbs={[{ name: title, path }]} title={[title]} size="lg" lead={`Last updated ${updated}.`} />
      <section className="on-light grain section-y relative bg-paper-50">
        <div className="container-x">
          <div className="prose-article max-w-[70ch]">
            {sections.map((s) => (
              <div key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((t) => (
                  <p key={t.slice(0, 24)}>{t}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
