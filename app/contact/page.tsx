import type { Metadata } from "next";
import { mailto, site } from "@/lib/site";

const title = "Contact Hassan Iqbal: Book a Call or Send Your App Link";
const description =
  "Book a 20-minute call or email your app link. Full-stack and AI developer for early-stage founders, working from Karachi with US-hours overlap.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact" },
};

export default function Contact() {
  return (
    <>
      <section className="dark">
        <div className="wrap page-head">
          <h1>Tell me what you are building.</h1>
          <p className="lede">
            The most useful first message has three things: a link to the app or a short description, what it should
            do that it does not do yet, and when you need it.
          </p>
          <div className="actions">
            <a className="btn" href={site.cal}>
              Book a 20-minute call
            </a>
            <a className="btn quiet" href={mailto("My product")}>
              Email {site.email}
            </a>
          </div>
        </div>
      </section>
      <section className="band light">
        <div className="wrap prose">
          <h2 style={{ marginTop: 0 }}>Other places to find me</h2>
          <ul>
            <li>
              <a href={site.contra}>Contra</a>, where my past clients have left their reviews
            </li>
            <li>
              <a href={site.fiverr}>Fiverr</a>, with reviews from my earlier clients
            </li>
            <li>
              <a href={site.linkedin}>LinkedIn</a>
            </li>
          </ul>
          <p>I work from {site.location}. My evenings overlap with the US working day.</p>
        </div>
      </section>
    </>
  );
}
