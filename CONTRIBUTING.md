# Contributing Guidelines

## Development Workflow

This project follows Test-Driven Development (TDD) principles. When adding new features:

1. **Write Tests First** (Red)
   - Write failing tests that describe the desired behavior
   - Run tests to confirm they fail

2. **Implement Feature** (Green)
   - Write the minimum code needed to make tests pass
   - Run tests to confirm they pass

3. **Refactor** (Refactor)
   - Improve code quality while keeping tests green
   - Ensure code follows SOLID principles

## Code Style

- Use TypeScript for type safety
- Follow existing code patterns and structure
- Write meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

## Commit Messages

Follow conventional commit format:
- `feat:` - New feature
- `fix:` - Bug fix
- `test:` - Adding or updating tests
- `refactor:` - Code refactoring
- `docs:` - Documentation changes
- `chore:` - Maintenance tasks

Example:
```
feat: Add sweet search by price range

Implemented search functionality to filter sweets by minimum and maximum price.
Added validation for price range inputs.

Co-authored-by: AI Tool Name <AI@users.noreply.github.com>
```

## AI Usage

When using AI tools:
1. Always add AI as co-author in commit messages
2. Review and understand all AI-generated code
3. Ensure code follows project conventions
4. Test thoroughly before committing

## Testing

- Write tests for all new features
- Maintain or improve test coverage
- Run tests before committing: `npm test`
- Fix any failing tests before pushing

## Pull Request Process

1. Create a feature branch
2. Write tests first (TDD)
3. Implement feature
4. Ensure all tests pass
5. Update documentation if needed
6. Create pull request with clear description

## Questions?

Feel free to open an issue for questions or discussions.

