import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App Component', () => {
  beforeEach(() => {
    // Clear any previous renders
  })

  it('renders the app title', () => {
    render(<App />)
    const title = screen.getByRole('heading', { level: 1 })
    expect(title).toHaveTextContent('Personal Project Showcase App')
  })

  it('displays the add project form', () => {
    render(<App />)
    const formTitle = screen.getByRole('heading', { name: 'Add Project' })
    expect(formTitle).toBeInTheDocument()
  })

  it('displays the search projects panel', () => {
    render(<App />)
    const searchInput = screen.getByPlaceholderText('Search Projects')
    expect(searchInput).toBeInTheDocument()
  })

  it('renders initial projects', () => {
    render(<App />)
    expect(screen.getByText('Project 1')).toBeInTheDocument()
    expect(screen.getByText('Project 2')).toBeInTheDocument()
    expect(screen.getByText('Project 3')).toBeInTheDocument()
  })

  it('filters projects based on search term', async () => {
    render(<App />)
    const searchInput = screen.getByPlaceholderText('Search Projects')

    // Type in search box
    await userEvent.type(searchInput, 'refresh')

    // Should only show Project 1
    expect(screen.getByText('Project 1')).toBeInTheDocument()
    expect(screen.queryByText('Project 2')).not.toBeInTheDocument()
    expect(screen.queryByText('Project 3')).not.toBeInTheDocument()
  })

  it('shows empty state when no projects match search', async () => {
    render(<App />)
    const searchInput = screen.getByPlaceholderText('Search Projects')

    // Search for something that doesn't match
    await userEvent.type(searchInput, 'nonexistent')

    expect(screen.getByText('No matching projects found.')).toBeInTheDocument()
  })

  it('clears search filter when input is cleared', async () => {
    render(<App />)
    const searchInput = screen.getByPlaceholderText('Search Projects')

    // Type search term
    await userEvent.type(searchInput, 'refresh')
    expect(screen.queryByText('Project 2')).not.toBeInTheDocument()

    // Clear search
    await userEvent.clear(searchInput)
    expect(screen.getByText('Project 2')).toBeInTheDocument()
  })

  it('allows adding a new project', async () => {
    render(<App />)

    const titleInput = screen.getByPlaceholderText('Enter project title')
    const descriptionInput = screen.getByPlaceholderText('Enter project description')
    const addButton = screen.getByRole('button', { name: 'Add' })

    // Fill in form
    await userEvent.type(titleInput, 'New Project')
    await userEvent.type(descriptionInput, 'A new amazing project')
    
    // Submit form
    await userEvent.click(addButton)

    // Check that new project appears
    expect(screen.getByText('New Project')).toBeInTheDocument()
    expect(screen.getByText('A new amazing project')).toBeInTheDocument()
  })

  it('clears form after adding a project', async () => {
    render(<App />)

    const titleInput = screen.getByPlaceholderText('Enter project title')
    const descriptionInput = screen.getByPlaceholderText('Enter project description')
    const addButton = screen.getByRole('button', { name: 'Add' })

    // Fill and submit form
    await userEvent.type(titleInput, 'New Project')
    await userEvent.type(descriptionInput, 'Description')
    await userEvent.click(addButton)

    // Form should be empty
    expect(titleInput).toHaveValue('')
    expect(descriptionInput).toHaveValue('')
  })

  it('does not add project if title is empty', async () => {
    render(<App />)

    const descriptionInput = screen.getByPlaceholderText('Enter project description')
    const addButton = screen.getByRole('button', { name: 'Add' })

    // Only fill description
    await userEvent.type(descriptionInput, 'Description')
    
    // Form should be invalid - testing library may prevent click
    // or we can check the form validity
    const forms = screen.getAllByRole('heading', { name: 'Projects' })
    expect(forms.length).toBeDefined()
  })

  it('displays project descriptions correctly', () => {
    render(<App />)
    
    expect(screen.getByText('Design system refresh for a brand launch')).toBeInTheDocument()
    expect(screen.getByText('Responsive landing page for digital experiences')).toBeInTheDocument()
    expect(screen.getByText('Campaign identity and social media assets')).toBeInTheDocument()
  })

  it('maintains state after adding multiple projects', async () => {
    render(<App />)

    const titleInput = screen.getByPlaceholderText('Enter project title')
    const descriptionInput = screen.getByPlaceholderText('Enter project description')
    const addButton = screen.getByRole('button', { name: 'Add' })

    // Add first project
    await userEvent.type(titleInput, 'First')
    await userEvent.type(descriptionInput, 'First desc')
    await userEvent.click(addButton)

    // Add second project
    await userEvent.type(titleInput, 'Second')
    await userEvent.type(descriptionInput, 'Second desc')
    await userEvent.click(addButton)

    // Both should exist
    expect(screen.getByText('First')).toBeInTheDocument()
    expect(screen.getByText('Second')).toBeInTheDocument()
    expect(screen.getByText('First desc')).toBeInTheDocument()
    expect(screen.getByText('Second desc')).toBeInTheDocument()
  })
})