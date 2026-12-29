import { Suspense } from "react";
import { IdeasBanner } from "@/components/features/ideas/ideas-banner";
import { IdeasExplorer } from "@/components/features/ideas/ideas-explorer";
import { IdeasExplorerSkeleton } from "@/components/features/ideas/ideas-explorer-skeleton";

export const metadata = {
  title: "Ideas",
  description:
    "Where all our great things begin — kumpulan artikel dan wawasan terbaru dari Suitmedia.",
};

export default function IdeasPage() {
  return (
    <>
      <IdeasBanner allowQueryOverride />
      <Suspense fallback={<IdeasExplorerSkeleton />}>
        <IdeasExplorer />
      </Suspense>
    </>
  );
}
