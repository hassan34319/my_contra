import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Close from "@/components/Close";
import { CaseRow, JsonLd, Pic, QuoteBlock, Stats, Tiles } from "@/components/Bits";
import { clientWork, ownWork, work, type Service } from "@/lib/content";
import { allServices as services } from "@/lib/all";
import { portfolios, type Portfolio } from "@/lib/portfolios";
import { mailto, site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => [...portfolios, ...services].map((s) => ({ slug: s.slug }));

type Props = { params: Promise<{ slug: string }> };
const by = (s: string) => work.find((w) => w.slug === s)!;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = portfolios.find((x) => x.slug === slug);
  const s = p ?? services.find((x) => x.slug === slug);
  if (!s) return {};
  const cover = p ? by(p.cases[0]).cover : by((s as Service).proof[0].slug).cover;
  return {
    title: { absolute: s.title },
    description: s.description,
    alternates: { canonical: `/${s.slug}` },
    openGraph: {
      title: s.title,
      description: s.description,
      url: `/${s.slug}`,
      images: [{ url: cover.src, width: cover.w, height: cover.h, alt: cover.alt }],
    },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: [cover.src] },
  };
}

function faqLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

function serviceLd(name: string, description: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}/${slug}`,
    areaServed: ["US", "GB", "CA", "AU"],
    provider: { "@type": "Person", name: site.name, url: site.url, sameAs: [site.contra, site.linkedin] },
  };
}

function Faq({ faq }: { faq: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {faq.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function PortfolioPage({ p }: { p: Portfolio }) {
  const cases = p.cases.map(by);
  const quotes = cases.filter((w) => w.quote).map((w) => w.quote!);
  const isLink = p.slug === "rebuild";
  const related = services.filter((s) => (s.group ?? "rebuild") === p.slug);
  const offerHref = isLink ? mailto("My app link") : site.cal;
  return (
    <>
      <JsonLd data={serviceLd(p.title, p.description, p.slug)} />
      <JsonLd data={faqLd(p.faq)} />

      <section className="dark hero">
        <div className="wrap hero-grid">
          <div>
            <h1>{p.h1}</h1>
            <p className="lede">{p.lede}</p>
            <div className="actions">
              <a className="btn" href={offerHref}>
                {p.offer.cta}
              </a>
              <a className="btn quiet" href={isLink ? site.cal : mailto(p.title)}>
                {isLink ? "Book a 20-minute call" : "Email Hassan"}
              </a>
            </div>
            <p className="trust">
              Built for the founders of{" "}
              {cases.map((w, i) => (
                <span key={w.slug}>
                  {i > 0 && (i === cases.length - 1 ? " and " : ", ")}
                  <strong>{w.name}</strong>
                </span>
              ))}
              .
            </p>
          </div>
          <div className={`hero-pic${cases.length > 1 ? " two" : ""}`}>
            <Pic img={cases[0].cover} eager />
            {cases[1] && <Pic img={cases[1].cover} eager />}
          </div>
        </div>
      </section>

      <Stats />

      <section className="band light" id="work">
        <div className="wrap">
          <h2>The work</h2>
          {cases.map((w, i) => (
            <CaseRow w={w} key={w.slug} eager={i === 0} />
          ))}
        </div>
      </section>

      <section className="band dark">
        <div className="wrap">
          <h2>{p.listHeading}</h2>
          <ul className="grid6">
            {p.list.map((item) => (
              <li key={item.t}>
                <strong>{item.t}</strong>
                <span>{item.d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <h2>How it runs</h2>
          <ol className="steps">
            {p.steps.map((s) => (
              <li key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap">
          <h2>What the founders said</h2>
          <div className={`quotes${quotes.length === 1 ? " one" : ""}`}>
            {quotes.map((q) => (
              <QuoteBlock q={q} key={q.name} />
            ))}
          </div>
        </div>
      </section>

      <section className="band loud offer">
        <div className="wrap">
          <h2>{p.offer.h}</h2>
          <p>{p.offer.p}</p>
          <div className="actions">
            <a className="btn" href={offerHref}>
              {p.offer.cta}
            </a>
          </div>
        </div>
      </section>

      <section className="band light">
        <div className="wrap">
          {p.more === "own" && (
            <>
              <h2>More AI work</h2>
              <Tiles items={[...ownWork, clientWork.find((c) => c.name === "Court forms assistant")!]} />
            </>
          )}
          {p.more === "client" && (
            <>
              <h2>More products I have built</h2>
              <Tiles items={clientWork.filter((c) => c.name !== "Court forms assistant")} />
            </>
          )}
          {p.more === "guides" && (
            <>
              <h2>Built with one of these?</h2>
              <ul className="checks">
                {related.map((s) => (
                  <li key={s.slug}>
                    <strong>
                      <Link href={`/${s.slug}`}>{s.nav}</Link>
                    </strong>
                    <span>{s.listHeading}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="allwork">
            <Link href="/work">See all projects</Link>
          </p>
          {p.more !== "guides" && related.length > 0 && (
            <ul className="checks" style={{ marginTop: "3rem" }}>
              {related.map((s) => (
                <li key={s.slug}>
                  <strong>
                    <Link href={`/${s.slug}`}>{s.nav}</Link>
                  </strong>
                  <span>{s.listHeading}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <h2>Questions founders ask</h2>
          <Faq faq={p.faq} />
        </div>
      </section>

      <Close heading={p.offer.h + "."} text={p.offer.p} subject={p.title} />
    </>
  );
}

function ServicePage({ s }: { s: Service }) {
  const group = s.group ?? "rebuild";
  const isLink = group === "rebuild";
  const parent = portfolios.find((p) => p.slug === group)!;
  return (
    <>
      <JsonLd data={serviceLd(s.title, s.description, s.slug)} />
      <JsonLd data={faqLd(s.faq)} />

      <section className="dark hero">
        <div className="wrap hero-grid">
          <div>
            <h1>{s.h1}</h1>
            <p className="lede">{s.intro[0]}</p>
            <div className="actions">
              <a className="btn" href={isLink ? mailto("My app link") : site.cal}>
                {isLink ? "Send me your app link" : "Book a 20-minute call"}
              </a>
              <a className="btn quiet" href={isLink ? site.cal : mailto(s.title)}>
                {isLink ? "Book a 20-minute call" : "Email Hassan"}
              </a>
            </div>
          </div>
          <div className="hero-pic">
            <Pic img={by(s.proof[0].slug).cover} eager />
          </div>
        </div>
      </section>

      <Stats />

      <section className="band light">
        <div className="wrap">
          {s.intro.slice(1).map((p, i) => (
            <p key={i} className="measure" style={{ fontSize: "1.15rem", marginBottom: "2.5rem" }}>
              {p}
            </p>
          ))}
          <h2>{s.listHeading}</h2>
          <ul className="checks">
            {s.list.map((item) => (
              <li key={item.t}>
                <strong>{item.t}</strong>
                <span>{item.d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <h2>Where I have done this</h2>
          {s.proof.map((p) => (
            <CaseRow w={by(p.slug)} key={p.slug} />
          ))}
          {s.note && <p className="note">{s.note}</p>}
          <p className="allwork">
            <Link href={`/${parent.slug}`}>See all my {parent.nav === "AI agents" ? "AI agent" : parent.nav.toLowerCase().replace(/s$/, "")} work</Link>
          </p>
        </div>
      </section>

      <section className="band light">
        <div className="wrap">
          <h2>Questions founders ask</h2>
          <Faq faq={s.faq} />
        </div>
      </section>

      <Close heading={parent.offer.h + "."} text={parent.offer.p} subject={s.title} />
    </>
  );
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = portfolios.find((x) => x.slug === slug);
  if (p) return <PortfolioPage p={p} />;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return <ServicePage s={s} />;
}
