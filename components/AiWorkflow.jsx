export default function AiWorkflow() {
  return (
    <section aria-labelledby="ai-workflow">
      <h2 id="ai-workflow">Building with AI</h2>
      <p className="plain">
        I used OpenAI Codex to migrate this portfolio from static HTML to
        Next.js. We split the page into reusable components, moved the
        screenshots into the public folder, and saved the changes in Git before
        deploying to Vercel.
      </p>
      <p className="plain">
        I want to get better at reading, reviewing, and debugging code produced
        with AI tools, and learn how teams use those tools to ship and maintain
        features.
      </p>
      <p className="plain">
        <a href="https://github.com/aaldabergenn/assel-portfolio/commits/main/">
          View the Git commit history
        </a>
      </p>
    </section>
  );
}
