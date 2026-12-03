import Screenshot from "./assets/Screenshot.png"

function ProjectCard({
  name,
  githubRepo,
  techUsed,
  description,
  learned,
  role,
  challenges
}) {
  return (
    <div className="project-card">
      <img src={Screenshot} alt={`${name} screenshot`} className="project-image" />
      
      <div className="project-content">
        <h2>{name}</h2>
        <p className="tech-stack"><strong>Tech Used:</strong> {techUsed}</p>
        
        <p><strong>What it does:</strong> {description}</p>
        <p><strong>What I learned:</strong> {learned}</p>
        
        {role && <p><strong>My Role:</strong> {role}</p>}
        
        <p><strong>Challenges solved:</strong> {challenges}</p>
        
        <a href={githubRepo} target="_blank" rel="noopener noreferrer" className="repo-btn">
          View GitHub Repo
        </a>
      </div>
    </div>
  );
}

export default ProjectCard