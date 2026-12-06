import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Close from "@/components/Close";
import { JsonLd, Pic, QuoteBlock } from "@/components/Bits";
import { work } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => work.map((w) => ({ slug: w.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  if (!w) return {};
  const images = [{ url: w.cover.src, width: w.cover.w, height: w.cover.h, alt: w.cover.alt }];
  return {
    title: w.seoTitle,
    description: w.description,
    alternates: { canonical: `/work/${w.slug}` },
    openGraph: { type: "article", title: w.seoTitle, description: w.description, url: `/work/${w.slug}`, images },
    twitter: { card: "summary_large_image", title: w.seoTitle, description: w.description, images: [w.cover.src] },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  if (!w) notFound();

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: w.title,
    description: w.description,
    image: `${site.url}${w.cover.src}`,
    author: { "@type": "Person", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/work/${w.slug}`,
  };

  return (
    <>
      <JsonLd data={ld} />
      <section className="dark">
        <div className="wrap page-head">
          <p className="date" style={{ margin: "0 0 1rem" }}>
            <Link href="/work">All work</Link>
          </p>
          <h1>{w.title}</h1>
        </div>
      </section>
      <section className="light body">
        <div className="wrap">
          <Pic img={w.cover} className="cover" eager />
          <dl className="meta">
            <dt>Came in as</dt>
            <dd>{w.was}</dd>
            <dt>Is now</dt>
            <dd>{w.now}</dd>
            <dt>My role</dt>
            <dd>{w.role}</dd>
            <dt>Built with</dt>
            <dd>{w.stack.join(", ")}</dd>
            <dt>See it</dt>
            <dd>
              {w.links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && ", "}
                  <a href={l.href}>{l.label}</a>
                </span>
              ))}
            </dd>
          </dl>
          <div className="prose">
            {w.sections.map((s) => (
              <div key={s.h}>
                <h2>{s.h}</h2>
                {s.p?.map((p, i) => <p key={i}>{p}</p>)}
                {s.ul && (
                  <ul>
                    {s.ul.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          {w.shots.length > 0 && (
            <div className={`shots n${w.shots.length}`}>
              {w.shots.map((s) => (
                <Pic img={s} key={s.src} />
              ))}
            </div>
          )}
        </div>
      </section>
      {w.quote && (
        <section className="band dark">
          <div className="wrap">
            <div className="quotes one">
              <QuoteBlock q={w.quote} />
            </div>
          </div>
        </section>
      )}
      <Close heading="Working on something similar?" subject={`Saw the ${w.name} case study`} />
    </>
  );
}
