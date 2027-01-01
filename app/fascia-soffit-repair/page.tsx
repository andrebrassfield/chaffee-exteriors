import type {Metadata} from 'next';
import Link from 'next/link';
import LeadForm from '@/components/LeadForm';
import {Header, Footer, CallLine} from '@/components/SiteChrome';
import {fasciaSoffit as page} from '@/content/fascia-soffit';
import {site} from '@/lib/site.config';

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: {canonical: page.path},
  openGraph: {title: page.metaTitle, description: page.metaDescription},
  twitter: {title: page.metaTitle, description: page.metaDescription},
};

export default function FasciaSoffitPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="page-hero money-hero">
          <div className="container money-hero-grid">
            <div>
              <span className="eyebrow">{page.eyebrow}</span>
              <h1>
                {page.headline.split('\n').map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </h1>
              <p>{page.intro}</p>
              <div className="hero-actions">
                <a className="button" href={site.PHONE_HREF}>
                  Call now <span>↗</span>
                </a>
                <a className="text-link" href="#estimate">
                  Send the form <span>↓</span>
                </a>
              </div>
              <CallLine />
            </div>
            <div className="panel" id="estimate">
              <span className="eyebrow">NEXT STEP</span>
              <h2 style={{marginTop: 16, fontSize: 32}}>Call or send the form.</h2>
              <p style={{marginTop: 16}}>Tell us the address and what you are seeing at the roofline. We confirm the visit and the price with you before any work starts.</p>
              <LeadForm service="fascia" />
            </div>
          </div>
        </section>

        <section className="container section">
          <span className="eyebrow">IS THIS WHAT I NEED?</span>
          <h2 style={{marginTop: 20}}>Signs of rot, pests, or water damage.</h2>
          <p style={{marginTop: 20, maxWidth: '62ch'}}>
            You do not need a diagnosis before you call. These are the signs that fascia or soffit may be failing, not just dirty.
          </p>
          <div className="grid-two" style={{marginTop: 36}}>
            {page.signs.map(([title, text]) => (
              <div className="panel" key={title}>
                <h3>{title}</h3>
                <p style={{marginTop: 16}}>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="protection-section">
          <div className="container grid-two">
            <div>
              <span className="eyebrow">WILL IT FIX IT?</span>
              <h2 style={{marginTop: 20}}>Repair helps when the wood is the cause.</h2>
              <p style={{marginTop: 22}}>
                Replacing rotten fascia or soffit can stop water from getting behind the gutter and into the roof edge. It can also give a sagging gutter solid wood to hang on again.
              </p>
              <p style={{marginTop: 18}}>
                Repair will not fix a roof leak, a clogged gutter left in place, or water already inside the house. Pest holes need the pests handled too. We tell you what we can repair and what needs another trade.
              </p>
            </div>
            <div>
              <span className="eyebrow">WHY CHAFFEE</span>
              <h2 style={{marginTop: 20}}>A local look at the roofline.</h2>
              <p style={{marginTop: 22}}>
                Chaffee Exteriors is owner-operated in Fort Smith. Gutter repair already includes a check of the fascia, because a hanger cannot hold in rotten wood.
              </p>
              <p style={{marginTop: 18}}>
                We explain the scope, confirm a written price before work starts, and stay inside the same rule as our other residential work: one job at or under $1,999. We do not split a project to get around that.
              </p>
              <p style={{marginTop: 18}}>
                Related:{' '}
                <Link href="/gutter-repair" className="text-link">
                  Gutter repair in Fort Smith <span>↗</span>
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="container section grid-two">
          <div>
            <span className="eyebrow">PROOF</span>
            <h2 style={{marginTop: 20}}>What we can show today.</h2>
            <p style={{marginTop: 22}}>
              This site does not publish customer reviews, ratings, or fascia and soffit job photos yet. We will not invent them.
            </p>
          </div>
          <div className="panel">
            <span className="eyebrow">TYPICAL COST</span>
            <h3 style={{marginTop: 20, fontSize: 36}}>Written price after a free inspection.</h3>
            <p style={{marginTop: 20}}>
              Chaffee Exteriors gives a written price after a free inspection. Third-party published averages are in{' '}
              <a className="text-link" href="#costs">
                What fascia and soffit repair costs
              </a>
              . Those figures are not a quote.
            </p>
            <p style={{marginTop: 16}}>
              That typical cost is not a quote. We confirm a written price after we see the work. One residential job stays at or under $1,999.
            </p>
            <a className="text-link" href="#estimate" style={{marginTop: 20}}>
              Call or send the form <span>↗</span>
            </a>
          </div>
        </section>

        <section className="container section" id="costs">
          <span className="eyebrow">PUBLISHED AVERAGES</span>
          <h2 style={{marginTop: 20}}>{page.costs.heading}</h2>
          <p style={{marginTop: 20, maxWidth: '62ch'}}>{page.costs.intro}</p>
          <div className="grid-two" style={{marginTop: 36}}>
            {page.costs.figures.map((figure) => (
              <div className="panel" key={figure.title}>
                <span className="eyebrow">Published average, not a quote</span>
                <h3 style={{marginTop: 16}}>{figure.title}</h3>
                <p style={{marginTop: 16}}>{figure.amount}</p>
                <p style={{marginTop: 16}}>
                  Source:{' '}
                  <a className="text-link" href={figure.href} rel="noopener noreferrer" target="_blank">
                    {figure.sourceLabel} <span>↗</span>
                  </a>
                </p>
              </div>
            ))}
          </div>
          <div className="panel" style={{marginTop: 36}}>
            <h3>What moves the price</h3>
            <p style={{marginTop: 16}}>{page.costs.drivers}</p>
            <p style={{marginTop: 16}}>{page.costs.close}</p>
            <a className="text-link" href="#estimate" style={{marginTop: 20}}>
              Call or send the form <span>↗</span>
            </a>
          </div>
        </section>

        <section className="container section faq-section">
          <div>
            <span className="eyebrow">GOOD QUESTIONS. CLEAR ANSWERS.</span>
            <h2>
              Fascia and soffit
              <br />
              questions.
            </h2>
          </div>
          <div className="faq-list">
            {page.faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span>+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-cta container">
          <span className="eyebrow">FORT SMITH. RIVER VALLEY.</span>
          <h2>
            See the wood.
            <br />
            Then decide.
          </h2>
          <a className="button" href={site.PHONE_HREF}>
            Call now <span>↗</span>
          </a>
          <CallLine />
          <p>
            Serving {site.SERVICE_AREAS.join(', ')}.
          </p>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: page.faqs.map(([q, a]) => ({
                '@type': 'Question',
                name: q,
                acceptedAnswer: {'@type': 'Answer', text: a},
              })),
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {'@type': 'ListItem', position: 1, name: 'Home', item: site.url},
                {'@type': 'ListItem', position: 2, name: page.title, item: site.url + page.path},
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: page.title,
              serviceType: 'Fascia and soffit repair',
              provider: {'@type': 'HomeAndConstructionBusiness', name: site.name, telephone: site.PHONE_SCHEMA, url: site.url},
              areaServed: site.SERVICE_AREAS,
              url: site.url + page.path,
              description: page.metaDescription,
            },
          ]),
        }}
      />
    </>
  );
}
