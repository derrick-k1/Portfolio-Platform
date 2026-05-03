# Portfolio Platform - Project Instructions

## Project Overview

This is a React-based portfolio showcase application built with Vite. It allows users to dynamically add projects, search/filter projects, and displays them in a responsive layout.

## Project Type

- **Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Testing**: Vitest + React Testing Library
- **Language**: JSX with ES Modules

## Architecture

### Directory Structure

```
src/
├── components/           # Reusable React components
│   ├── AddProjectForm.jsx
│   ├── ProjectList.jsx
│   ├── ProjectItem.jsx
│   ├── *.test.jsx       # Component tests
│   └── index.js         # Component exports
├── App.jsx              # Main app component
├── App.test.jsx         # Integration tests
├── main.jsx             # React entry point
├── index.css            # Global styles
├── App.css              # App component styles
└── setup.js             # Test configuration
```

## Development Workflow

### Available Scripts

- `npm run dev` - Start development server (port 5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests in watch mode
- `npm run test:ui` - Interactive test UI

### Code Style Guidelines

1. **Functional Components**: All components are functional components with hooks
2. **Prop Validation**: Use PropTypes for all component props
3. **CSS Naming**: BEM-inspired class naming (e.g., `.panel-header`)
4. **Component Separation**: Keep components focused and single-responsibility
5. **Error Handling**: Validate user input before state updates

## Testing

### Test Structure

- Unit tests for individual components
- Integration tests for App component behavior
- User interaction tests for forms and filtering
- Edge case testing (empty states, whitespace, etc.)

### Running Tests

```bash
npm test                # Watch mode
npm run test:ui        # Interactive UI
```

### Test Guidelines

- Write tests for new features before implementing
- Aim for >80% code coverage
- Test user interactions, not implementation details
- Use proper test descriptions

## Common Tasks

### Adding a New Feature

1. Create component file in `src/components/`
2. Create corresponding `.test.jsx` file
3. Add PropTypes for all props
4. Export from `src/components/index.js`
5. Import and use in parent component
6. Update README if necessary

### Debugging

- Use browser DevTools for frontend debugging
- Use React DevTools extension for component inspection
- Check Vitest output for test failures
- Use `npm run test:ui` for interactive test debugging

### Deployment

The built output in `dist/` can be deployed to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static file server

## Dependencies

### Core

- React 18.2.0
- Vite 5.0.8

### Dev Dependencies

- Vitest 1.0.4
- React Testing Library 14.1.2
- jsdom 23.0.1
- PropTypes 15.8.1
- ESLint 8.55.0
- React ESLint plugins

## Performance Considerations

- Component rendering is optimized through proper state management
- Search filtering is done client-side (suitable for current dataset size)
- CSS is minified in production builds
- No unnecessary re-renders due to local state isolation

## Browser Support

Modern browsers with ES6 support:
- Chrome 51+
- Firefox 48+
- Safari 10+
- Edge 15+

## Known Limitations

- No backend integration (data is client-side only)
- No image upload (uses text URLs)
- No project editing/deletion (only add)
- No data persistence (resets on page reload)

## Future Enhancements

- Backend API integration for data persistence
- Project editing and deletion
- Image upload functionality
- Categories/tags for projects
- Dark mode toggle
- Export/import functionality
