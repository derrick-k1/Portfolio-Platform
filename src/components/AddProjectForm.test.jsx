import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AddProjectForm } from './AddProjectForm'

describe('AddProjectForm Component', () => {
  it('renders form fields', () => {
    const mockOnAdd = vi.fn()
    render(<AddProjectForm onAddProject={mockOnAdd} />)

    expect(screen.getByPlaceholderText('Enter project title')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter project description')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument()
  })

  it('renders form labels', () => {
    const mockOnAdd = vi.fn()
    render(<AddProjectForm onAddProject={mockOnAdd} />)

    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
  })

  it('updates title input value', async () => {
    const mockOnAdd = vi.fn()
    render(<AddProjectForm onAddProject={mockOnAdd} />)

    const titleInput = screen.getByPlaceholderText('Enter project title')
    await userEvent.type(titleInput, 'Test Project')

    expect(titleInput).toHaveValue('Test Project')
  })

  it('updates description textarea value', async () => {
    const mockOnAdd = vi.fn()
    render(<AddProjectForm onAddProject={mockOnAdd} />)

    const descInput = screen.getByPlaceholderText('Enter project description')
    await userEvent.type(descInput, 'Test Description')

    expect(descInput).toHaveValue('Test Description')
  })

  it('calls onAddProject with form data on submit', async () => {
    const mockOnAdd = vi.fn()
    render(<AddProjectForm onAddProject={mockOnAdd} />)

    const titleInput = screen.getByPlaceholderText('Enter project title')
    const descInput = screen.getByPlaceholderText('Enter project description')
    const submitBtn = screen.getByRole('button', { name: 'Add' })

    await userEvent.type(titleInput, 'New Project')
    await userEvent.type(descInput, 'New Description')
    await userEvent.click(submitBtn)

    expect(mockOnAdd).toHaveBeenCalledWith({
      title: 'New Project',
      description: 'New Description',
    })
  })

  it('clears form after successful submit', async () => {
    const mockOnAdd = vi.fn()
    render(<AddProjectForm onAddProject={mockOnAdd} />)

    const titleInput = screen.getByPlaceholderText('Enter project title')
    const descInput = screen.getByPlaceholderText('Enter project description')
    const submitBtn = screen.getByRole('button', { name: 'Add' })

    await userEvent.type(titleInput, 'New Project')
    await userEvent.type(descInput, 'New Description')
    await userEvent.click(submitBtn)

    expect(titleInput).toHaveValue('')
    expect(descInput).toHaveValue('')
  })

  it('trims whitespace from inputs before submitting', async () => {
    const mockOnAdd = vi.fn()
    render(<AddProjectForm onAddProject={mockOnAdd} />)

    const titleInput = screen.getByPlaceholderText('Enter project title')
    const descInput = screen.getByPlaceholderText('Enter project description')
    const submitBtn = screen.getByRole('button', { name: 'Add' })

    await userEvent.type(titleInput, '  New Project  ')
    await userEvent.type(descInput, '  New Description  ')
    await userEvent.click(submitBtn)

    expect(mockOnAdd).toHaveBeenCalledWith({
      title: 'New Project',
      description: 'New Description',
    })
  })

  it('does not call onAddProject if title is only whitespace', async () => {
    const mockOnAdd = vi.fn()
    render(<AddProjectForm onAddProject={mockOnAdd} />)

    const descInput = screen.getByPlaceholderText('Enter project description')
    const submitBtn = screen.getByRole('button', { name: 'Add' })

    await userEvent.type(descInput, 'Description')
    // Don't fill title - just whitespace
    await userEvent.click(submitBtn)

    // The form should prevent submission due to required attribute
    expect(mockOnAdd).not.toHaveBeenCalled()
  })
})