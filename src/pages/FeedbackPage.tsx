import { loadLatestFeedback } from "@/lib/localState";

export function FeedbackPage() {
  const feedback = loadLatestFeedback();

  if (feedback === null) {
    return (
      <section className="empty-state">
        <h1>No feedback yet</h1>
        <p>Submit a Project Lab artifact to generate rubric scores, feedback, and a portfolio summary.</p>
        <a className="primary-link" href="#/submit">
          Submit project
        </a>
      </section>
    );
  }

  return (
    <section className="page-stack">
      <header className="dashboard-hero">
        <div>
          <p className="eyebrow">AI-powered grading</p>
          <h1>{feedback.level.replaceAll("_", " ")}</h1>
          <p>{feedback.portfolioSummary}</p>
        </div>
        <div className="score-ring">
          <strong>{feedback.score}</strong>
          <span>score</span>
        </div>
      </header>
      <div className="split-layout">
        <article className="panel">
          <h2>Strengths</h2>
          <ul className="check-list vertical">
            {feedback.strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </article>
        <article className="panel">
          <h2>Suggested improvements</h2>
          <ul className="check-list vertical">
            {feedback.improvements.map((improvement) => (
              <li key={improvement}>{improvement}</li>
            ))}
          </ul>
        </article>
      </div>
      <article className="panel">
        <h2>Rubric breakdown</h2>
        <div className="rubric-list">
          {feedback.rubricScores.map((score) => (
            <div className="rubric-row" key={score.criterion}>
              <strong>{score.criterion}</strong>
              <span>
                {score.earned}/{score.possible}
              </span>
              <p>{score.note}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
