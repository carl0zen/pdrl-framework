# Contributing to PDRL Framework

Thank you for your interest in contributing to the PDRL (Plan-Do-Review-Loop) Framework! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Testing Guidelines](#testing-guidelines)
- [Code Style](#code-style)
- [Submitting Changes](#submitting-changes)
- [Reporting Issues](#reporting-issues)
- [License](#license)

## Code of Conduct

This project follows a Code of Conduct that all contributors are expected to adhere to:

- **Be respectful**: Treat all contributors with respect and professionalism
- **Be constructive**: Provide constructive feedback and criticism
- **Be collaborative**: Work together to improve the framework
- **Be inclusive**: Welcome contributions from people of all backgrounds

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git
- Docker (optional, for LaTeX compilation)
- Basic knowledge of React, Vite, and Tailwind CSS

### Setting Up the Development Environment

1. Fork the repository on GitHub

2. Clone your fork:
```bash
git clone https://github.com/YOUR_USERNAME/pdrl-framework.git
cd pdrl-framework
```

3. Add the upstream repository:
```bash
git remote add upstream https://github.com/carl0zen/pdrl-framework.git
```

4. Install demo dependencies:
```bash
cd demo
npm install
```

5. Start the development server:
```bash
npm run dev
```

## Development Workflow

### Branching Strategy

- `main`: Production-ready code
- `develop`: Integration branch for features
- `feature/*`: Feature branches
- `bugfix/*`: Bug fix branches
- `hotfix/*`: Critical production fixes

### Creating a New Feature

1. Update your local repository:
```bash
git checkout develop
git pull upstream develop
```

2. Create a feature branch:
```bash
git checkout -b feature/your-feature-name
```

3. Make your changes and commit:
```bash
git add .
git commit -m "feat: add your feature description"
```

4. Push to your fork:
```bash
git push origin feature/your-feature-name
```

5. Create a Pull Request on GitHub

### Commit Message Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```bash
feat(demo): add citation verification animation
fix(simulator): resolve timing drift issue
docs(readme): update installation instructions
test(components): add tests for AgentCard component
```

## Testing Guidelines

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm run test:coverage

# Run tests with UI
npm run test:ui
```

### Writing Tests

- **Unit Tests**: Test individual components and functions
- **Integration Tests**: Test component interactions and workflows
- **Coverage**: Maintain 80%+ code coverage

**Example test:**
```javascript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import AgentCard from '../AgentCard';

describe('AgentCard', () => {
  it('renders agent name correctly', () => {
    render(<AgentCard agentId="author" status="idle" />);
    expect(screen.getByText(/Research Paper Author/i)).toBeInTheDocument();
  });
});
```

### Test Requirements

All pull requests must:
- Include tests for new features
- Update existing tests when modifying features
- Pass all existing tests
- Maintain or improve code coverage

## Code Style

### JavaScript/React

- Use functional components with hooks
- Follow ESLint configuration
- Use arrow functions for components
- Add JSDoc comments for complex functions
- Use meaningful variable and function names

**Example:**
```javascript
/**
 * AgentCard Component
 * Displays individual agent status and current activity
 *
 * @param {string} agentId - Unique identifier for the agent
 * @param {string} status - Current agent status (idle, active, completed)
 * @param {number} progress - Progress percentage (0-100)
 */
const AgentCard = ({ agentId, status, progress }) => {
  // Component logic
};
```

### CSS/Tailwind

- Use Tailwind utility classes
- Group related utilities (layout, then appearance, then behavior)
- Use custom classes only when necessary
- Maintain responsive design principles

### Accessibility

- Add ARIA labels to interactive elements
- Ensure keyboard navigation works
- Use semantic HTML elements
- Test with screen readers
- Maintain color contrast ratios (WCAG AA minimum)

## Submitting Changes

### Pull Request Process

1. **Update Documentation**: Ensure README and relevant docs are updated

2. **Add Tests**: Include tests for all new functionality

3. **Run Tests Locally**: Ensure all tests pass
```bash
npm test
npm run lint
npm run build
```

4. **Update CHANGELOG**: Add entry to CHANGELOG.md

5. **Create Pull Request**: Use the PR template and provide:
   - Clear description of changes
   - Related issue numbers
   - Screenshots (for UI changes)
   - Breaking changes (if any)

6. **Code Review**: Address reviewer feedback

7. **Merge**: Maintainer will merge after approval

### Pull Request Template

```markdown
## Description
Brief description of the changes

## Related Issues
Fixes #123

## Changes Made
- Added feature X
- Fixed bug Y
- Updated documentation

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed

## Screenshots (if applicable)
[Add screenshots here]

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests pass locally
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
```

## Reporting Issues

### Bug Reports

When reporting bugs, include:

1. **Description**: Clear description of the bug
2. **Steps to Reproduce**: Step-by-step instructions
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Environment**:
   - OS and version
   - Node.js version
   - Browser and version
6. **Screenshots**: If applicable
7. **Error Logs**: Console output or error messages

### Feature Requests

When requesting features, include:

1. **Problem Statement**: What problem does this solve?
2. **Proposed Solution**: How should it work?
3. **Alternatives Considered**: Other approaches you've thought about
4. **Additional Context**: Any other relevant information

## Development Areas

### Priority Contributions Needed

1. **Testing**: Improve test coverage
2. **Accessibility**: Enhance WCAG compliance
3. **Documentation**: Improve guides and examples
4. **Performance**: Optimize rendering and bundles
5. **Features**: See GitHub Issues for feature requests

### Documentation Contributions

- Fix typos and grammatical errors
- Improve clarity and examples
- Add missing documentation
- Translate documentation
- Create tutorials and guides

## License

By contributing to the PDRL Framework, you agree that your contributions will be licensed under the Apache License 2.0.

## Questions?

- **Issues**: [GitHub Issues](https://github.com/carl0zen/pdrl-framework/issues)
- **Discussions**: [GitHub Discussions](https://github.com/carl0zen/pdrl-framework/discussions)
- **Email**: carlos@perezpriego.com

## Acknowledgments

Thank you to all contributors who help make the PDRL Framework better!

---

**Last Updated**: 2025-11-02
