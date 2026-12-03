import ProjectCard from "./ProjectCard"
import "./App.css"

function Portfolio() {
  return (
    <div className="portfolio-container">
      <header>
        <h1>My Developer Portfolio</h1>
        <p>Here are some of the projects I have built so far.</p>
      </header>

      <main className="projects-grid">
        {/* Project 1 */}
        <ProjectCard
          name="HTML and CSS"
          screenshot="https://placeholder.com"
          githubRepo="https://github.com"
          techUsed="HTML and CSS"
          description="Markup language and styling language that make the website look aesthetic."
          learned="Use the functions to make it work, by writing <div> in HTML and div {border} in CSS."
          role="Frontend Developer"
          challenges="Trying to use SASS functions. I had to go to settings and write commandos to make it work."
        />

        {/* Project 2 */}
        <ProjectCard
          name="JavaScript"
          screenshot="https://placeholder.com"
          githubRepo="https://github.com"
          techUsed="JavaScript"
          description="A programming language that makes the website function perfectly."
          learned="Booleans, mathematics, and logic."
          role="Frontend developer"
          challenges="Understanding the language itself compared to Python."
        />

        {/* Project 3 */}
        <ProjectCard
          name="React"
          screenshot="https://placeholder.com"
          githubRepo="https://github.com"
          techUsed="React"
          description="A free, open-source JavaScript library that makes me build user interfaces from reusable components."
          learned="Using the terminal to start React."
          role="Frontend Developer"
          challenges="Trying to connect the React project after shutting down it. Moving the src to a new React folder when the technology struggles."
        />
      </main>
    </div>
  )
}

export default Portfolio