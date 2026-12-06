import Link from "next/link";
import type { Img, Quote, Small, Work } from "@/lib/content";
import { site } from "@/lib/site";

export function Pic({ img, className, eager }: { img: Img; className?: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={img.src}
      width={img.w}
      height={img.h}
      alt={img.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function QuoteBlock({ q }: { q: Quote }) {
  return (
    <figure className="quote">
      <blockquote>
        <p>{q.text}</p>
      </blockquote>
      <figcaption>
        <strong>{q.name}</strong>, {q.org}. <a href={site.contraReviews}>Verified review on Contra</a>
      </figcaption>
    </figure>
  );
}

export function Stats() {
  return (
    <section className="loud stats" aria-label="Track record">
      <div className="wrap">
        <ul>
          <li>
            <strong>Top 1%</strong>of independents on Contra
          </li>
          <li>
            <strong>53</strong>client reviews, 5.0 on Contra and Fiverr
          </li>
          <li>
            <strong>$160K+</strong>earned from client work
          </li>
          <li>
            <strong>50+</strong>projects shipped in 4 years
          </li>
        </ul>
      </div>
    </section>
  );
}

export function CaseRow({ w, eager }: { w: Work; eager?: boolean }) {
  return (
    <article className="case">
      <Link href={`/work/${w.slug}`} className="case-pic" aria-hidden="true" tabIndex={-1}>
        <Pic img={w.cover} eager={eager} />
      </Link>
      <div className="case-body">
        <h3>
          <Link href={`/work/${w.slug}`}>{w.name}</Link>
        </h3>
        <dl>
          <dt>Came in as</dt>
          <dd className="was">{w.was}</dd>
          <dt>Is now</dt>
          <dd className="now">{w.now}</dd>
        </dl>
        {w.quote && (
          <p className="case-quote">
            &ldquo;{w.quote.text}&rdquo; <strong>{w.quote.name}</strong>, {w.quote.org}
          </p>
        )}
        <p className="stackline">{w.stack.slice(0, 6).join(", ")}</p>
        <Link href={`/work/${w.slug}`}>Read the {w.name} case study</Link>
      </div>
    </article>
  );
}

export function Tiles({ items }: { items: Small[] }) {
  return (
    <div className="tiles">
      {items.map((o) => (
        <article className="tile" key={o.name}>
          <Pic img={o.cover} />
          <h3>{o.href ? <a href={o.href}>{o.name}</a> : o.name}</h3>
          <p>{o.what}</p>
          <p className="stackline">{o.stack}</p>
        </article>
      ))}
    </div>
  );
}
