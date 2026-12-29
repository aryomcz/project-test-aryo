import { IdeasBanner } from "@/components/features/ideas/ideas-banner";
import { IdeasExplorerSkeleton } from "@/components/features/ideas/ideas-explorer-skeleton";

export default function IdeasLoading() {
  return (
    <>
      <IdeasBanner />
      <IdeasExplorerSkeleton />
    </>
  );
}
