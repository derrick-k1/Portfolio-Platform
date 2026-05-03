# Portfolio Platform

A modern, responsive web application for showcasing creative agency projects with dynamic project management.

## Features

- **Landing Page**: Clean display of project portfolio
- **Add Project Form**: Dynamically add new projects with title and description
- **Search Functionality**: Real-time filtering of projects by title or description
- **Responsive Design**: Adapts seamlessly to all screen sizes
- **Component-Based Architecture**: Clean, maintainable code structure

## Project Structure

```
src/
├── App.jsx              # Main app component
├── App.css              # App styling
├── main.jsx             # React entry point
├── index.css            # Global styles
├── setup.js             # Test setup file
├── App.test.jsx         # App integration tests
└── components/
    ├── AddProjectForm.jsx      # Add project form component
    ├── AddProjectForm.test.jsx  # Form tests
    ├── ProjectList.jsx         # Project list container
    ├── ProjectList.test.jsx     # List tests
    ├── ProjectItem.jsx         # Individual project item
    ├── ProjectItem.test.jsx     # Item tests
    └── index.js                # Component exports
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser. The app will hot-reload as you make changes.

### Build

```bash
npm run build
```

Creates an optimized production build in the `dist/` folder.

### Preview

```bash
npm run preview
```

Preview the production build locally.

## Testing

This project uses **Vitest** and **React Testing Library** for comprehensive testing.

### Run Tests

```bash
npm test
```

Runs all tests in watch mode.

### Run Tests with UI

```bash
npm run test:ui
```

Opens an interactive UI for viewing and debugging tests.

### Test Coverage

Tests are organized by:
- **Unit Tests**: Individual component functionality
- **Integration Tests**: App component behavior with multiple changes
- **User Interaction Tests**: Form submission, search filtering, etc.

#### Test Files

- `src/App.test.jsx` - App integration tests (add projects, search, filtering)
- `src/components/AddProjectForm.test.jsx` - Form component tests
- `src/components/ProjectList.test.jsx` - List filtering and rendering tests
- `src/components/ProjectItem.test.jsx` - Project item display tests

#### Example Test Scenarios

1. **Adding Projects**: Verify new projects appear immediately
2. **Searching**: Filter projects by title or description
3. **Form Validation**: Ensure empty fields are handled correctly
4. **State Management**: Check that state persists across interactions
5. **Edge Cases**: Empty results, whitespace trimming, case-insensitive search

## Component Architecture

### App Component
- Manages projects and search state
- Handles adding new projects
- Passes data and callbacks to child components

### AddProjectForm Component
- Handles user input for new projects
- Validates and trims data
- Calls parent callback on submission

### ProjectList Component
- Filters projects based on search term
- Renders empty state when needed
- Maps projects to ProjectItem components

### ProjectItem Component
- Displays individual project information
- Simple presentational component
- Receives project data via props

## Technologies Used

- **React** (18.2.0) - UI library
- **Vite** (5.0.8) - Build tool and dev server
- **Vitest** (1.0.4) - Unit testing framework
- **React Testing Library** (14.1.2) - React component testing
- **PropTypes** (15.8.1) - Runtime type checking
- **jsdom** (23.0.1) - DOM implementation for testing

## Styling

The application uses modern CSS with:
- Responsive design with flexbox and grid
- Mobile-first approach
- Rounded corners and smooth interactions
- Light theme with dark mode support (via CSS media queries)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Maintenance

### Adding New Features

1. Create new component in `src/components/`
2. Create corresponding test file (`.test.jsx`)
3. Export from `src/components/index.js`
4. Import and use in appropriate parent component
5. Add tests for new functionality

### Debugging

1. Use browser DevTools (F12)
2. Check React component tree in React DevTools
3. Run `npm test` to identify failing tests
4. Use `npm run test:ui` for interactive debugging

### Performance Optimization

- Use React DevTools Profiler to identify bottlenecks
- Consider useMemo/useCallback for expensive operations
- Lazy load components if needed with React.lazy()

## Contributing

When adding features:
1. Write tests first (TDD approach recommended)
2. Ensure all tests pass
3. Follow existing code style
4. Update this README if adding major features