---
layout: default
title: Getting Started with DOMSpec
---

# Getting Started with DOMSpec

Welcome to DOMSpec! This guide will help you understand and start using DOMSpec in your projects.

## Installation

### Using npm
```bash
npm install @domspec/core @domspec/taxonomy

yarn add @domspec/core @domspec/taxonomy
```

## Basic Concepts
### 1. Resource Taxonomy
DOMSpec uses a taxonomy system to categorize different types of resources:
type ResourceTaxonomy = 
  | 'ui'         // User interface elements
  | 'content'    // Content and media
  | 'geospatial' // Location-based data
  | 'financial'  // Financial information
  | 'healthcare' // Health-related data

### 2. Resource Specifications

Define your resources using the ResourceSpec interface:
```typescript
interface ResourceSpec {
  taxonomy: ResourceTaxonomy;
  type: string;
  name: string;
  description?: string;
  props?: Record<string, any>;
  methods?: string[];
  events?: string[];
}
```

## Your First DOMSpec Resource
Let's create a simple button component specification:
```typescript
import { ResourceSpec } from '@domspec/core';

const buttonSpec: ResourceSpec = {
  taxonomy: 'ui',
  type: 'component',
  name: 'Button',
  description: 'Interactive button element',
  props: {
    variant: {
      type: 'enum',
      values: ['primary', 'secondary', 'danger'],
      default: 'primary'
    },
    size: {
      type: 'enum',
      values: ['small', 'medium', 'large'],
      default: 'medium'
    },
    disabled: {
      type: 'boolean',
      default: false
    }
  },
  methods: ['click', 'focus', 'blur'],
  events: ['onClick', 'onFocus', 'onBlur']
};
```

Extending the Taxonomy
You can extend the base taxonomy for your specific needs:
typescript// Extend for your industry
type ExtendedTaxonomy = ResourceTaxonomy | 'education' | 'entertainment';

// Create domain-specific specs
const courseSpec: ResourceSpec<ExtendedTaxonomy> = {
  taxonomy: 'education',
  type: 'resource',
  name: 'Course',
  props: {
    title: { type: 'string', required: true },
    duration: { type: 'number', unit: 'hours' },
    level: {
      type: 'enum',
      values: ['beginner', 'intermediate', 'advanced']
    }
  }
};
Integration Examples
With React
typescriptimport React from 'react';
import { useResourceSpec } from '@domspec/react';

function Button() {
  const spec = useResourceSpec(buttonSpec);
  
  return (
    <button 
      className={`btn btn-${spec.props.variant} btn-${spec.props.size}`}
      disabled={spec.props.disabled}
    >
      {spec.props.children}
    </button>
  );
}
With Node.js
typescriptimport { validateSpec, ResourceRegistry } from '@domspec/core';

// Create a registry
const registry = new ResourceRegistry();

// Register your specs
registry.register(buttonSpec);
registry.register(courseSpec);

// Validate data against specs
const isValid = validateSpec(buttonSpec, {
  variant: 'primary',
  size: 'large',
  disabled: false
});
Best Practices

Start Simple: Begin with basic taxonomies and expand as needed
Document Everything: Use descriptions for all specs
Version Your Specs: Track changes to specifications
Test Thoroughly: Validate your specs with real data
Share and Collaborate: Contribute to the community

Next Steps

Explore the Taxonomy in detail
Read our Journey to understand our vision
Contribute to the project
Join the Discussion

Need Help?

📖 Check our FAQ
💬 Ask in [GitHub Discussions](https://github.com/domspec/welcome/discussions)
🐛 Report issues on [GitHub](https://github.com/domspec/welcome/issues)
📧 Email us at jetroolowole@trakfox.com