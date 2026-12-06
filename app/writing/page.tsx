import type { Metadata } from "next";
import Link from "next/link";
import Close from "@/components/Close";
import { allPosts as posts } from "@/lib/all";

const title = "Writing: Shipping AI-Built Apps and AI Agents";
const description =
  "Notes from real client work: when to rebuild an AI-built app, what to check in a Bolt or Replit app before launch, and keeping AI outputs consistent.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/writing" },
  openGraph: { title, description, url: "/writing" },
};

export default function Writing() {
  return (
    <>
      <section className="dark">
        <div className="wrap page-head">
          <h1>Notes from the work</h1>
          <p className="lede">What I have learned taking AI-built apps to production and building agents.</p>
        </div>
      </section>
      <section className="band light">
        <div className="wrap">
          <ul className="postlist">
            {posts.map((p) => (
              <li key={p.slug}>
                <h3>
                  <Link href={`/writing/${p.slug}`}>{p.title}</Link>
                </h3>
                <p>{p.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Close />
    </>
  );
}
