import { useState } from 'react'
import PropTypes from 'prop-types'

export function AddProjectForm({ onAddProject }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim() && description.trim()) {
      onAddProject({ title: title.trim(), description: description.trim() })
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <label>
        <span>Title</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter project title"
          required
        />
      </label>
      <label>
        <span>Description</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter project description"
          required
        />
      </label>
      <button type="submit">Add</button>
    </form>
  )
}

AddProjectForm.propTypes = {
  onAddProject: PropTypes.func.isRequired,
}