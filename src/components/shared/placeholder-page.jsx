import Link from "next/link";
import { IdeasBanner } from "@/components/features/ideas/ideas-banner";

export function PlaceholderPage({ title, subtitle, description }) {
  return (
    <>
      <IdeasBanner title={title} subtitle={subtitle} />
      <section className="mx-auto max-w-2xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <p className="text-base leading-relaxed text-[#555555] sm:text-lg">
          {description}
        </p>
        <div className="mt-8">
          <Link
            href="/ideas"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#FF6600] px-7 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#E65C00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600]/60 focus-visible:ring-offset-2"
          >
            Kembali ke Ideas
          </Link>
        </div>
      </section>
    </>
  );
}
