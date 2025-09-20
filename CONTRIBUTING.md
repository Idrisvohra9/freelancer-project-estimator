# Contributing to Freelancer's Project Estimator

First off, thank you for considering contributing to the Freelancer's Project Estimator! It's people like you that make this tool better for the entire freelance community.

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. Please read and follow it in all your interactions with the project.

## Development Process

We follow a "fork-and-pull" Git workflow:

1. **Fork** the repo on GitHub
2. **Clone** the project to your own machine
3. **Commit** changes to your own branch
4. **Push** your work back up to your fork
5. Submit a **Pull Request** so that we can review your changes

NOTE: Be sure to merge the latest from "upstream" before making a pull request!

## Setting Up Development Environment

1. **Prerequisites**:
   - Node.js (v18 or higher)
   - npm or yarn
   - Git

2. **Installation Steps**:
   ```bash
   # Clone your fork of the repo
   git clone https://github.com/Idrisvohra9/freelance-project-estimator.git

   # Navigate to project directory
   cd freelance-project-estimator

   # Install dependencies
   npm install

   # Start development server
   npm run dev
   ```

3. **Project Structure**:
   ```
   src/
   ├── components/
   │   ├── calculator/     # Calculator-specific components
   │   └── shared/        # Reusable components
   ├── constants/         # Application constants
   ├── hooks/            # Custom React hooks
   ├── types/            # TypeScript type definitions
   └── utils/            # Utility functions
   ```

## Making Changes

### Branch Names

Use descriptive branch names that reflect the changes you're making:

- `feature/new-feature-name`
- `fix/bug-description`
- `improvement/what-is-improving`
- `docs/what-is-documented`

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat: add new feature`
- `fix: resolve specific issue`
- `docs: update documentation`
- `style: format code`
- `refactor: restructure code`
- `test: add tests`

### Pull Request Process

1. Update the README.md with details of changes if necessary
2. Update the TypeScript types if you're changing interfaces
3. Include screenshots/GIFs for UI changes
4. Link any related issues
5. Request review from maintainers

## Style Guide

### TypeScript Guidelines

- Use TypeScript's strict mode
- Define interfaces for component props
- Use meaningful type names
- Avoid using `any`

### React Guidelines

- Use functional components
- Implement proper prop types
- Use hooks appropriately
- Memoize callbacks and values when necessary

### CSS Guidelines

- Follow TailwindCSS best practices
- Use semantic class names
- Maintain dark/light theme consistency
- Follow mobile-first approach

## Testing

- Write unit tests for utility functions
- Include component tests for complex components
- Test both light and dark themes
- Verify calculations with different inputs

## Documentation

- Document complex calculations
- Include JSDoc comments for functions
- Update type definitions
- Add inline comments for complex logic

## Getting Help

If you need help, you can:

1. Check existing issues and discussions
2. Create a new issue
3. Join our community chat (if available)
4. Tag maintainers in comments

## Recognition

Contributors will be:

- Listed in the README.md
- Mentioned in release notes
- Credited in the application's about page

Thank you for contributing!