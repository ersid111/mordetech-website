import Link from 'next/link';
import { Section, SectionHead, Button } from '@/components/ui';
import { SignalChain } from '@/components/SignalChain';
import { InspectionCell } from '@/components/InspectionCell';
import { solutions } from '@/content/solutions';
import { industries } from '@/content/industries';
import { caseStudies } from '@/content/case-studies';
import { site, whatsappHref } from '@/content/site';
import { pageMeta, JsonLd, breadcrumbSchema } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Industrial Automation, AI Vision & IoT for Manufacturing Plants',
  description:
    'Siemens PLC and SCADA engineering, AI vision inspection, OEE and predictive maintenance for manufacturing plants. Pune, India.',
  path: '/',
});

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.9" aria-hidden="true" className="shrink-0">
      <path d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M2 12h19m-8-8 8 8-8 8'} />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }])} />
      <InspectionCell>
        <div className="technologies">
          <div className="shell">
            <p>Technologies<br /> we integrate</p>
            <span className="siemens">SIEMENS</span>
            <span className="mitsubishi">
              <svg width="41" height="36" viewBox="0 0 60 52" fill="currentColor" aria-hidden="true">
                <path d="M30 0 40 17.33 30 34.66 20 17.33ZM30 34.66H10L0 52H20ZM30 34.66H50L60 52H40Z"/>
              </svg>
              <span>MITSUBISHI<br />ELECTRIC</span>
            </span>
            <span className="schneider">Schneider<small>Electric</small></span>
            <span className="opc">OPC <i>UA</i></span>
            <span className="mqtt">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
                <path d="M1 3A28 28 0 0 1 29 31M1 11A20 20 0 0 1 21 31M1 19A12 12 0 0 1 13 31M1 27A4 4 0 0 1 5 31"/>
              </svg>MQTT
            </span>
          </div>
        </div>

        <Section id="solutions" className="bg-ground">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="mt-3 text-step-4">Automation for your production line</h2>
            </div>
            <Link className="inline-flex items-center gap-3 font-display font-semibold text-accent hover:underline mb-1" href="/solutions">
              All solutions <Arrow />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {solutions.map(s => (
              <Link key={s.slug} href={`/solutions/${s.slug}`} className="equipment-card">
                <div className={`product ${s.slug}`} />
                <h3 className="text-xl flex items-center justify-between gap-2">{s.nav}<Arrow diagonal /></h3>
                <p className="mt-3 text-ink-soft leading-relaxed">{s.summary}</p>
              </Link>
            ))}
          </div>
        </Section>
      </InspectionCell>

      <Section dark>
        <SectionHead eyebrow="Connected systems" title="How machine data reaches your team"
          lede="We read signals from the equipment you already run. Your control and safety systems stay in place." />
        <div className="mt-8"><SignalChain /></div>
        <p className="mt-10 font-mono text-xs text-ink-invert/75 leading-relaxed">
          OPC UA · MQTT · Siemens S7 · Modbus TCP/RTU · Profinet &amp; Profibus via gateway
        </p>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-[2fr_3fr] gap-10">
          <SectionHead eyebrow="Industries" title="Where we work"
            lede="Explore the production challenges, equipment and operating conditions we work with in each industry." />
          <div className="border-t border-paper-edge">
            {industries.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`}
                className="flex justify-between gap-6 items-center py-5 border-b border-paper-edge hover:text-accent">
                <h3 className="text-xl">{i.nav}</h3>
                <Arrow diagonal />
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-ground">
        <SectionHead eyebrow="Case studies" title="On the factory floor" />
        <div className="mt-9 grid gap-8 md:grid-cols-3">
          {caseStudies.map((c) => (
            <Link key={c.slug} href={`/case-studies/${c.slug}`}
              className="field-notes group border-t-2 border-paper-edge pt-6 hover:border-action transition-colors">
              <p className="font-mono text-xs uppercase tracking-wider text-accent-deep">{c.sector}</p>
              <h3 className="mt-3 text-step-2 group-hover:text-accent">{c.title}</h3>
              <p className="mt-3 text-ink-soft">{c.challenge}</p>
              <span className="mt-5 inline-flex gap-3 font-display text-sm font-bold items-center">Read case study <Arrow /></span>
            </Link>
          ))}
        </div>
      </Section>

      <Section dark className="assessment border-b border-ground-edge">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <SectionHead eyebrow="Plant assessment" title="Walk the line with our engineers"
            lede="Show us where defects or delays occur. We’ll review the data you already collect and identify where automation can help most." />
          <div className="flex gap-3 flex-wrap">
            <Button href="/contact">Book a plant assessment <Arrow /></Button>
            <Button href={whatsappHref('Hello MordeTech — I would like to arrange a plant assessment.')} variant="ghost" external>
              WhatsApp us
            </Button>
          </div>
        </div>
        <a href={site.phoneHref} className="mt-4 inline-block text-accent-light hover:underline">{site.phone}</a>
      </Section>
    </>
  );
}
