import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-site px-gutter py-section">
      <h1 className="text-hero">Page not found</h1>
      <div className="btns">
        <Link className="btn btn--ink" href="/">
          Back to Cooperion
        </Link>
      </div>
    </main>
  );
}
