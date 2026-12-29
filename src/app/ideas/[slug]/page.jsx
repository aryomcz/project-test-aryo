import { Suspense } from "react";
import { notFound } from "next/navigation";
import { IdeaDetailSkeleton } from "@/components/features/ideas/idea-detail-skeleton";
import { IdeaDetailView } from "@/components/features/ideas/idea-detail-view";
import { isValidSlug } from "@/lib/utils";
import { getCachedUpstreamIdeaBySlug } from "@/services/idea.service";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    return { title: "Artikel Tidak Ditemukan" };
  }

  try {
    const idea = await getCachedUpstreamIdeaBySlug(slug);
    if (!idea) {
      return { title: "Artikel Tidak Ditemukan" };
    }

    return {
      title: idea.title,
      description: `Baca artikel "${idea.title}" di Suitmedia Ideas.`,
    };
  } catch {
    return { title: "Ideas" };
  }
}

async function IdeaDetailContent({ params }) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    notFound();
  }

  let idea = null;
  try {
    idea = await getCachedUpstreamIdeaBySlug(slug);
  } catch {
    notFound();
  }

  if (!idea) {
    notFound();
  }

  return <IdeaDetailView idea={idea} />;
}

export default function IdeaDetailPage({ params }) {
  return (
    <Suspense fallback={<IdeaDetailSkeleton />}>
      <IdeaDetailContent params={params} />
    </Suspense>
  );
}
