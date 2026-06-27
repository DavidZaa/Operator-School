import { projects } from "@/data/curriculum";
import { loadPortfolio } from "@/lib/localState";

export function PortfolioPage() {
  const artifacts = loadPortfolio();

  return (
    <section className="page-stack">
      <header className="page-header">
        <p className="eyebrow">Workflow portfolio</p>
        <h1>Proof that the learner can use AI to produce real work.</h1>
        <p>Each graded submission becomes an artifact: a workflow, assistant, SOP, prompt system, chatbot blueprint, or business deliverable.</p>
      </header>
      {artifacts.length === 0 ? (
        <div className="empty-state inline">
          <h2>No artifacts yet</h2>
          <p>Submit a Project Lab deliverable to build the portfolio.</p>
          <a className="primary-link" href="#/submit">
            Submit first artifact
          </a>
        </div>
      ) : (
        <div className="portfolio-grid">
          {artifacts.map((artifact) => {
            const project = projects.find((candidate) => candidate.id === artifact.projectId);
            return (
              <article className="portfolio-card" key={artifact.id}>
                <span>{project?.portfolioArtifact ?? "AI workflow artifact"}</span>
                <h2>{artifact.title}</h2>
                <p>{artifact.summary}</p>
                <strong>{artifact.score}/100</strong>
                <small>{new Date(artifact.createdAt).toLocaleDateString()}</small>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
