import { FileSearch } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  title = "Belum ada artikel ditemukan",
  description = "Ubah pengaturan urutan atau jumlah item per halaman untuk menampilkan artikel lain.",
  actionLabel = "Reset Filter",
  onAction,
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/70 px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6600]/10 text-[#FF6600]">
        <FileSearch aria-hidden="true" className="h-6 w-6" />
      </div>
      <h2 className="text-lg font-semibold text-[#1A1A1A]">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#666666]">{description}</p>
      {onAction ? (
        <Button onClick={onAction} className="mt-6">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
