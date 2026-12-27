import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";
import { Contours } from "@/components/ui/Contours";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative isolate flex min-h-[82svh] items-center overflow-hidden bg-paper pt-28 text-ink"
    >
      <Contours variant="a" />

      <div className="wrap py-16">
        <p className="hud-label">Error 404</p>
        <p aria-hidden="true" className="cond notfound-code mt-4">
          404
        </p>
        <h1 className="cond mt-2 max-w-3xl text-[clamp(2.6rem,5vw,5rem)]">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-ink-soft">
          The address may be wrong, or the page may have moved. Head back to
          the homepage or browse the project list instead.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="cut-btn is-solid w-full sm:w-auto">
            <Home aria-hidden="true" />
            Back to homepage
          </Link>
          <Link href="/projects" className="cut-btn w-full sm:w-auto">
            View projects
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
