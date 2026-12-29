import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ErrorState({
  title = "Gagal memuat artikel",
  message = "Terjadi kendala saat mengambil data dari server.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/60 px-6 py-16 text-center"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
        <AlertCircle aria-hidden="true" className="h-6 w-6" />
      </div>
      <h2 className="text-lg font-semibold text-[#1A1A1A]">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#555555]">{message}</p>
      {onRetry ? (
        <Button onClick={onRetry} className="mt-6">
          <RefreshCw aria-hidden="true" className="h-4 w-4" />
          Coba Lagi
        </Button>
      ) : null}
    </div>
  );
}
