import PropTypes from 'prop-types'
import { ProjectItem } from './ProjectItem'

export function ProjectList({ projects, searchTerm }) {
  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="project-list">
      {filteredProjects.length > 0 ? (
        filteredProjects.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))
      ) : (
        <p className="empty-state">No matching projects found.</p>
      )}
    </div>
  )
}

ProjectList.propTypes = {
  projects: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    })
  ).isRequired,
  searchTerm: PropTypes.string.isRequired,
}