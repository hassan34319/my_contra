import Link from "next/link";

export default function NotFound() {
  return (
    <section className="dark">
      <div className="wrap page-head" style={{ paddingBottom: "6rem" }}>
        <h1>That page does not exist.</h1>
        <p className="lede">
          Go back to the <Link href="/">home page</Link> or see <Link href="/work">all work</Link>.
        </p>
      </div>
    </section>
  );
}
