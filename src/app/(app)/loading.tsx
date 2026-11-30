import { ArticleCardSkeleton, LivePlayerSkeleton, ProjectCardSkeleton } from "../components/ui/Skeletons";

export default function Loading() {
  return (
    <div className="container" role="status" aria-label="Carregando conteúdo" style={{ padding: "4rem 1.5rem" }}>
      <span className="sr-only">Carregando conteúdo, aguarde.</span>
      <LivePlayerSkeleton />
      <div className="grid-cols-1-2-3" style={{ marginTop: "2rem" }}>
        {[0, 1, 2].map((item) => <ProjectCardSkeleton key={item} />)}
      </div>
      <div className="grid-cols-1-2-3" style={{ marginTop: "2rem" }}>
        {[0, 1, 2].map((item) => <ArticleCardSkeleton key={item} />)}
      </div>
    </div>
  );
}
