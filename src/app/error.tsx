"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-site px-gutter py-section">
      <h1 className="text-hero">This page is temporarily unavailable</h1>
      <div className="btns">
        <button className="btn btn--ink" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
