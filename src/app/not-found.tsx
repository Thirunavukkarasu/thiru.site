import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="prose">
      <h2>Page not found</h2>
      <p>
        That page doesn&apos;t exist, or it has moved. Try the{" "}
        <Link href="/">home page</Link> or the <Link href="/writing">blog</Link>.
      </p>
    </div>
  );
}
