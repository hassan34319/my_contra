import { mailto, site } from "@/lib/site";

export default function Close({
  heading = "Tell me what you are building.",
  text = "Twenty minutes on a call, or an email with your link. Either way, the reply comes from me.",
  subject = "My product",
}: {
  heading?: string;
  text?: string;
  subject?: string;
}) {
  return (
    <section className="band dark close">
      <div className="wrap">
        <h2>{heading}</h2>
        <p>{text}</p>
        <div className="actions">
          <a className="btn" href={site.cal}>
            Book a 20-minute call
          </a>
          <a className="btn quiet" href={mailto(subject)}>
            Email Hassan
          </a>
        </div>
      </div>
    </section>
  );
}
