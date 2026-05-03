import { useState } from 'react'
import { AddProjectForm, ProjectList } from './components'
import './App.css'

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'Project 1', description: 'Design system refresh for a brand launch' },
    { id: 2, title: 'Project 2', description: 'Responsive landing page for digital experiences' },
    { id: 3, title: 'Project 3', description: 'Campaign identity and social media assets' },
  ])
  const [searchTerm, setSearchTerm] = useState('')

  const addProject = (newProject) => {
    setProjects([...projects, { ...newProject, id: Date.now() }])
  }

  return (
    <div className="App">
      <header className="header">
        <h1>Personal Project Showcase App</h1>
      </header>

      <main>
        <section className="panel add-panel">
          <div className="panel-header">
            <h2>Add Project</h2>
          </div>
          <AddProjectForm onAddProject={addProject} />
        </section>

        <section className="panel list-panel">
          <div className="panel-header search-panel-header">
            <input
              type="text"
              placeholder="Search Projects"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <ProjectList projects={projects} searchTerm={searchTerm} />
        </section>
      </main>
    </div>
  )
}

export default App