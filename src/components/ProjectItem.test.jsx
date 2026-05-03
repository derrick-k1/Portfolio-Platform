import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ProjectItem } from './ProjectItem'

describe('ProjectItem Component', () => {
  const mockProject = {
    id: 1,
    title: 'Test Project',
    description: 'Test Description',
  }

  it('renders project title', () => {
    render(<ProjectItem project={mockProject} />)
    expect(screen.getByText('Test Project')).toBeInTheDocument()
  })

  it('renders project description', () => {
    render(<ProjectItem project={mockProject} />)
    expect(screen.getByText('Test Description')).toBeInTheDocument()
  })

  it('renders project icon', () => {
    render(<ProjectItem project={mockProject} />)
    const icon = screen.getByText('X')
    expect(icon).toHaveClass('project-icon')
  })

  it('applies correct CSS classes', () => {
    const { container } = render(<ProjectItem project={mockProject} />)
    const item = container.querySelector('.project-item')
    expect(item).toBeInTheDocument()
  })
})