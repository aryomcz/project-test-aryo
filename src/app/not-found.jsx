import Link from "next/link";

export const metadata = {
  title: "Halaman Tidak Ditemukan",
};

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      <p className="text-6xl font-bold text-[#FF6600]">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-[#222222] sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 text-base text-[#8C8C8C]">
        Tautan yang Anda buka mungkin sudah dipindahkan atau tidak tersedia.
      </p>
      <Link
        href="/ideas"
        className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-[#FF6600] px-7 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#E65C00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600]/60 focus-visible:ring-offset-2"
      >
        Kembali ke Ideas
      </Link>
    </section>
  );
}
