import Link from 'next/link';
import { Section, SectionHead, Button } from '@/components/ui';
import { solutions } from '@/content/solutions';
import { pageMeta, JsonLd, breadcrumbSchema } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Solutions — PLC, SCADA, AI Vision, IIoT and Predictive Maintenance',
  description:
    'AI vision quality inspection, Siemens PLC and SCADA engineering, industrial IoT and OEE, and predictive maintenance with energy monitoring.',
  path: '/solutions',
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Solutions', path: '/solutions' }])} />
      <Section dark className="page-mast">
        <SectionHead
          as="h1"
          eyebrow="Solutions"
          title="Automation for existing plants"
          lede="We integrate machine vision, automation and data collection with your existing control systems. Your team receives the source code and documentation."
        />
      </Section>

      <Section>
        <div className="grid gap-6">
          {solutions.map((s) => (
            <article key={s.slug} className="service-row rounded-card border border-paper-edge bg-paper-raised p-7 transition-colors">
              <div className={`product ${s.slug}`} aria-hidden="true" />
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="text-step-3">
                    <Link href={`/solutions/${s.slug}`} className="text-ink hover:text-accent-deep transition-colors">
                      {s.title}
                    </Link>
                  </h2>
                  <p className="font-mono text-[0.76rem] text-accent-deep m-0">{s.outcome}</p>
                </div>
                <p className="mt-3 text-ink-soft max-w-prose">{s.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.stack.slice(0, 5).map((t) => (
                    <li key={t} className="rounded-card border border-paper-edge px-2.5 py-1 font-mono text-[0.72rem] text-ink-muted">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6"><Button href={`/solutions/${s.slug}`} variant="ghost">Read more</Button></div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section dark>
        <SectionHead title="Not sure which applies?" lede="Walk through your production line with an engineer to choose where to start." />
        <div className="mt-7"><Button href="/contact">Book a Plant Assessment</Button></div>
      </Section>
    </>
  );
}
