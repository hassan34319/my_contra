import type { Metadata } from "next";
import Link from "next/link";
import Close from "@/components/Close";
import { Pic, Tiles } from "@/components/Bits";
import { clientWork, ownWork, work } from "@/lib/content";
import { site } from "@/lib/site";

const title = "Portfolio: AI Agents, SaaS Rebuilds & Web Apps";
const description =
  "Case studies from Hassan Iqbal: NestLink, Prsoo, Procursea, Syndri and Chronicler, plus marketplaces, stores and AI tools. Next.js, Supabase, Claude.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { title, description, url: "/work" },
};

export default function WorkIndex() {
  return (
    <>
      <section className="dark">
        <div className="wrap page-head">
          <h1>All work</h1>
          <p className="lede">Five products written up in full, then the smaller ones.</p>
        </div>
      </section>

      <section className="band light">
        <div className="wrap">
          <h2 className="sr">Case studies</h2>
          <div className="tiles big">
            {work.map((w) => (
              <article className="tile" key={w.slug}>
                <Link href={`/work/${w.slug}`} aria-hidden="true" tabIndex={-1}>
                  <Pic img={w.cover} />
                </Link>
                <h3>
                  <Link href={`/work/${w.slug}`}>{w.name}</Link>
                </h3>
                <p>{w.now}</p>
                <p className="stackline">{w.stack.slice(0, 5).join(", ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <h2>More client work</h2>
          <Tiles items={clientWork} />
        </div>
      </section>

      <section className="band light">
        <div className="wrap">
          <h2>Things I built for myself</h2>
          <p className="measure" style={{ marginBottom: "2rem" }}>
            These are not client projects. I built them to work with tools my client work had not needed yet.
          </p>
          <Tiles items={ownWork} />
          <p className="allwork">
            The rest of my portfolio, with client reviews, is on <a href={site.contra}>Contra</a>.
          </p>
        </div>
      </section>

      <Close />
    </>
  );
}
