import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ProjectList } from './ProjectList'

describe('ProjectList Component', () => {
  const mockProjects = [
    { id: 1, title: 'Project One', description: 'Description 1' },
    { id: 2, title: 'Project Two', description: 'Description 2' },
    { id: 3, title: 'Project Three', description: 'Description 3' },
  ]

  it('renders all projects when search term is empty', () => {
    render(<ProjectList projects={mockProjects} searchTerm="" />)
    expect(screen.getByText('Project One')).toBeInTheDocument()
    expect(screen.getByText('Project Two')).toBeInTheDocument()
    expect(screen.getByText('Project Three')).toBeInTheDocument()
  })

  it('filters projects by title', () => {
    render(<ProjectList projects={mockProjects} searchTerm="One" />)
    expect(screen.getByText('Project One')).toBeInTheDocument()
    expect(screen.queryByText('Project Two')).not.toBeInTheDocument()
    expect(screen.queryByText('Project Three')).not.toBeInTheDocument()
  })

  it('filters projects by description', () => {
    render(<ProjectList projects={mockProjects} searchTerm="Description 2" />)
    expect(screen.getByText('Project Two')).toBeInTheDocument()
    expect(screen.queryByText('Project One')).not.toBeInTheDocument()
  })

  it('is case insensitive when filtering', () => {
    render(<ProjectList projects={mockProjects} searchTerm="project one" />)
    expect(screen.getByText('Project One')).toBeInTheDocument()
  })

  it('shows empty state when no projects match', () => {
    render(<ProjectList projects={mockProjects} searchTerm="nonexistent" />)
    expect(screen.getByText('No matching projects found.')).toBeInTheDocument()
  })

  it('shows empty state when projects array is empty', () => {
    render(<ProjectList projects={[]} searchTerm="" />)
    expect(screen.getByText('No matching projects found.')).toBeInTheDocument()
  })

  it('renders multiple ProjectItem components', () => {
    const { container } = render(<ProjectList projects={mockProjects} searchTerm="" />)
    const items = container.querySelectorAll('.project-item')
    expect(items).toHaveLength(3)
  })
})