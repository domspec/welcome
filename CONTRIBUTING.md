# Contributing to DOMSpec

First off, thank you for considering contributing to DOMSpec! 🎉

## Code of Conduct

This project and everyone participating in it is governed by the [DOMSpec Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check existing issues. When you create a bug report, include as many details as possible using our issue template.

### 💡 Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:
- A clear and descriptive title
- A detailed description of the proposed enhancement
- Examples of how it would be used
- Why this enhancement would be useful

### 🔧 Pull Requests

1. Fork the repo and create your branch from `main`
2. If you've added code, add tests
3. Ensure the test suite passes
4. Make sure your code lints
5. Issue that pull request!

## Development Setup

```bash
# Clone your fork
git clone https://github.com/domspec/welcome.git
cd welcome

# Install dependencies
npm install

# Run tests
npm test

# Build documentation
npm run build:docs

# Serve documentation locally
npm run serve:docs
```

## Taxonomy Contributions
When contributing to the DOMSpec taxonomy:

Follow the existing patterns
Include comprehensive documentation
Add examples for new categories
Ensure backward compatibility

Example:

```typescript
// Good taxonomy addition
type NewCategory = 'education' | 'entertainment';

// Include documentation
/**
 * @category education - Educational resources and learning materials
 * @category entertainment - Media and entertainment content
 */
```

## Commit Guidelines
We follow Conventional Commits:

feat: New feature
fix: Bug fix
docs: Documentation changes
style: Code style changes (formatting, etc)
refactor: Code refactoring
test: Adding tests
chore: Maintenance tasks

Example:

feat: add healthcare taxonomy category

- Add healthcare resource types
- Include HL7 compliance notes
- Add usage examples

## Documentation Style Guide

Use Markdown for all documentation
Include code examples where applicable
Keep language clear and concise
Add navigation links between related topics

## Questions?
Feel free to open an issue with the question label or start a discussion in GitHub Discussions.

## Recognition
Contributors will be recognized in:

The project README
Release notes
Our documentation site

Thank you for contributing to DOMSpec! 🚀