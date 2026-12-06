import Link from "next/link";
import Close from "@/components/Close";
import { JsonLd, Pic, QuoteBlock, Stats } from "@/components/Bits";
import { work } from "@/lib/content";
import { allPosts } from "@/lib/all";
import { portfolios } from "@/lib/portfolios";
import { mailto, site } from "@/lib/site";

const doorText: Record<string, string> = {
  rebuild: "Built with Bolt, Replit or Lovable and stuck before launch. I audit it, then fix or rebuild it.",
  "ai-agents": "An agent that talks to your customers and does real work, with the product built around it.",
  "full-stack": "No technical co-founder. I take the product from the first call to paying users.",
};

const doorPic: Record<string, string> = { rebuild: "nestlink", "ai-agents": "syndri", "full-stack": "prsoo" };

export default function Home() {
  const by = (s: string) => work.find((w) => w.slug === s)!;
  const quotes = ["nestlink", "prsoo", "syndri", "chronicler"].map((s) => by(s).quote!);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: "Muhammad Hassan Iqbal",
    jobTitle: site.role,
    description: site.description,
    url: site.url,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
    sameAs: [site.contra, site.linkedin],
    knowsAbout: [
      "Taking Bolt, Replit and Lovable apps to production",
      "AI agent development",
      "Full-stack web development",
      "Next.js",
      "Supabase",
      "Claude API",
      "Stripe",
    ],
  };

  return (
    <>
      <JsonLd data={person} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url }} />

      <section className="dark hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Founders bring me the product. I ship it.</h1>
            <p className="lede">
              I&rsquo;m Hassan Iqbal, a full-stack and AI developer. I have taken a Bolt prototype to paying
              customers, launched an AI coaching app in four weeks, and built the WhatsApp agent for an
              a16z-backed startup.
            </p>
            <div className="actions">
              <a className="btn" href={site.cal}>
                Book a 20-minute call
              </a>
              <a className="btn quiet" href={mailto("My product")}>
                Email Hassan
              </a>
            </div>
            <p className="trust">
              Built for the founders of <strong>NestLink</strong>, <strong>Prsoo</strong>, <strong>Syndri</strong>,{" "}
              <strong>Procursea</strong> and <strong>Chronicler</strong>.
            </p>
          </div>
          <div className="hero-pic two">
            <Pic img={by("nestlink").cover} eager />
            <Pic img={by("prsoo").cover} eager />
          </div>
        </div>
      </section>

      <Stats />

      <section className="band dark">
        <div className="wrap">
          <h2>Which of these is you?</h2>
          <div className="doors">
            {portfolios.map((p) => (
              <Link className="door" href={`/${p.slug}`} key={p.slug}>
                <Pic img={by(doorPic[p.slug]).cover} />
                <div>
                  <h3>{p.door}</h3>
                  <p>{doorText[p.slug]}</p>
                  <span>See the {p.nav === "AI agents" ? "AI agent" : p.nav.toLowerCase().replace(/s$/, "")} work</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band light">
        <div className="wrap">
          <h2>What the founders said</h2>
          <div className="quotes">
            {quotes.map((q) => (
              <QuoteBlock q={q} key={q.name} />
            ))}
          </div>
          <p className="allwork">
            Read all 53: <a href={site.contraReviews}>19 on Contra</a> and <a href={site.fiverr}>34 on Fiverr</a>
          </p>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <h2>Notes from the work</h2>
          <ul className="postlist">
            {allPosts.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <h3>
                  <Link href={`/writing/${p.slug}`}>{p.title}</Link>
                </h3>
                <p>{p.description}</p>
              </li>
            ))}
          </ul>
          <p className="allwork">
            <Link href="/writing">Read all the notes</Link>
          </p>
        </div>
      </section>

      <Close />
    </>
  );
}
