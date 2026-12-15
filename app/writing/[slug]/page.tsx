import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Close from "@/components/Close";
import { JsonLd } from "@/components/Bits";
import { allPosts as posts } from "@/lib/all";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

// Shorter titles for search results. The page itself shows the full headline.
const seoTitles: Record<string, string> = {
  "two-way-calendar-sync-without-duplicates": "Two-Way Google Calendar Sync Without Duplicate Events",
  "onboarding-videos-instead-of-text-guide": "Chatbot Onboarding: Short Videos Beat a Text Guide",
  "how-i-work-with-founders": "How I Work With Founders as a Freelance Developer",
  "design-wanted-pages-engineering-had-bugs": "Design vs Engineering Priorities at a Startup",
  "supabase-rls-disabled-in-public": "Supabase RLS Disabled in Public: What It Means and the Fix",
  "google-casa-tier-2-assessment": "Google CASA Tier 2 Assessment: What It Involves for Gmail",
  "casa-al1-tier-2-assessment": "CASA AL1 (Formerly Tier 2): A Real Assessment, Start to Finish",
  "casa-scan-findings-ai-built-app": "What a CASA Scan Flags in AI-Built Apps and How to Fix It",
  "casa-saq-evidence-questions": "CASA SAQ Evidence: The Questions the Lab Asked Us to Prove",
  "owasp-zap-before-casa-scan": "OWASP ZAP Before a CASA Scan: What It Flagged on a Real App",
  "bolt-app-to-nextjs-supabase": "Moving a Bolt App to Next.js and Supabase: What Carries Over",
  "ai-code-audit-69000-lines": "AI Code Audit: How I Audited 69,000 Lines of AI Code",
  "rebuild-or-fix-ai-built-app": "Rebuild or Fix an AI-Built App? How I Decide",
  "five-checks-ai-built-app": "5 Checks for Apps Built With Bolt, Replit or Lovable",
  "ai-image-and-spec-sheet-mismatch": "AI Image and Spec Sheet Mismatch: How We Fixed It",
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  const title = seoTitles[p.slug] ?? p.title;
  return {
    title: { absolute: title },
    description: p.description,
    alternates: { canonical: `/writing/${p.slug}` },
    openGraph: {
      type: "article",
      title,
      description: p.description,
      url: `/writing/${p.slug}`,
      publishedTime: p.date,
      authors: [site.name],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/writing/${p.slug}`,
  };
  const date = new Date(p.date + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <article>
        <header className="dark">
          <div className="wrap page-head">
            <p className="date" style={{ margin: "0 0 1rem" }}>
              <Link href="/writing">Writing</Link>
            </p>
            <h1>{p.title}</h1>
            <p className="date">
              By {site.name}, <time dateTime={p.date}>{date}</time>
            </p>
          </div>
        </header>
        <div className="light body">
          <div className="wrap">
            <div className="prose">
              {p.blocks.map((b, i) =>
                "h" in b ? (
                  <h2 key={i}>{b.h}</h2>
                ) : "code" in b ? (
                  <pre key={i}>
                    <code>{b.code}</code>
                  </pre>
                ) : "ul" in b ? (
                  <ul key={i}>
                    {b.ul.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={i}>{b.p}</p>
                )
              )}
              {p.related && p.related.length > 0 && (
                <>
                  <h2>Read next</h2>
                  <ul>
                    {p.related
                      .map((s) => posts.find((x) => x.slug === s))
                      .filter((x): x is (typeof posts)[number] => Boolean(x))
                      .map((r) => (
                        <li key={r.slug}>
                          <Link href={`/writing/${r.slug}`}>{r.title}</Link>
                        </li>
                      ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </article>
      <Close subject={`Read: ${p.title}`} heading={p.close?.heading} text={p.close?.text} />
    </>
  );
}
