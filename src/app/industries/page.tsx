import Link from 'next/link';
import { Section, SectionHead, Button } from '@/components/ui';
import { industries } from '@/content/industries';
import { pageMeta, JsonLd, breadcrumbSchema } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Industries — Cement, Automotive, Chemical, Food, Pharma, OEMs',
  description:
    'Industrial automation for cement, automotive, chemical and process, food and beverage, pharmaceutical plants and industrial OEMs.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }])} />
      <Section dark className="page-mast mast-robot">
        <SectionHead
          as="h1"
          eyebrow="Industries"
          title="Automation by industry"
          lede="From inspecting tablets to tracking press downtime, we design controls and inspection systems around the conditions on your line."
        />
      </Section>

      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {industries.map((i, index) => (
            <Link
              key={i.slug}
              href={`/industries/${i.slug}`}
              className="group rounded-card border border-paper-edge bg-paper-raised p-6 transition-colors hover:border-accent-deep"
            >
              <div className="mb-6 flex justify-between items-center font-mono text-accent" aria-hidden="true"><span>0{index + 1}</span><span className="text-xl">↗</span></div>
              <h2 className="text-step-2 group-hover:text-accent-deep transition-colors">{i.title}</h2>
              <p className="mt-2.5 text-ink-soft m-0">{i.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {i.pressures.slice(0, 2).map((p) => (
                  <li key={p} className="rounded-card border border-paper-edge px-2.5 py-1 font-mono text-[0.7rem] text-ink-muted">
                    {p}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </Section>

      <Section dark>
        <SectionHead title="Your sector not listed?" lede="The underlying work — control, vision, data, condition monitoring — applies across discrete and process manufacturing. Tell us what you run." />
        <div className="mt-7"><Button href="/contact">Book a Plant Assessment</Button></div>
      </Section>
    </>
  );
}
