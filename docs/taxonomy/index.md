### 21. docs/taxonomy/index.md
```markdown
---
layout: default
title: DOMSpec Taxonomy
---

# DOMSpec Taxonomy

The DOMSpec Taxonomy provides a comprehensive classification system for web development resources. It's designed to be both exhaustive and extensible, allowing projects to use it as-is or adapt it to their specific needs.

## Core Taxonomy

### Base Categories

```typescript
type ResourceTaxonomy = 
  | 'ui'         // User interface elements
  | 'content'    // Content and media resources
  | 'geospatial' // Location and mapping data
  | 'financial'  // Financial and monetary resources
  | 'healthcare' // Health and medical data

Detailed Category Definitions
UI (User Interface)
The ui category encompasses all visual and interactive elements:
typescriptinterface UIResource extends ResourceSpec {
  taxonomy: 'ui';
  subtype: 'component' | 'layout' | 'theme' | 'animation';
  // UI-specific properties
  accessibility?: {
    role: string;
    aria: Record<string, any>;
  };
  responsive?: {
    breakpoints: string[];
    behavior: 'stack' | 'hide' | 'resize';
  };
}
Examples:

Buttons, forms, modals
Navigation menus
Grid systems
Theme configurations

Content
The content category covers all informational resources:
typescriptinterface ContentResource extends ResourceSpec {
  taxonomy: 'content';
  subtype: 'article' | 'media' | 'document' | 'dataset';
  metadata?: {
    author?: string;
    publishDate?: Date;
    tags?: string[];
    license?: string;
  };
}
Examples:

Blog posts, articles
Images, videos, audio
PDFs, spreadsheets
JSON/CSV datasets

Geospatial
The geospatial category handles location-based data:
typescriptinterface GeospatialResource extends ResourceSpec {
  taxonomy: 'geospatial';
  subtype: 'location' | 'route' | 'boundary' | 'feature';
  coordinates?: {
    lat: number;
    lng: number;
    altitude?: number;
  };
  projection?: string;
}
Examples:

Points of interest
Routes and directions
Administrative boundaries
Geographic features

Financial
The financial category manages monetary and economic data:
typescriptinterface FinancialResource extends ResourceSpec {
  taxonomy: 'financial';
  subtype: 'transaction' | 'account' | 'report' | 'instrument';
  compliance?: {
    standards: string[]; // ['ISO-4217', 'GAAP', etc.]
    jurisdiction?: string;
  };
}
Examples:

Transactions, invoices
Account statements
Financial reports
Trading instruments

Healthcare
The healthcare category covers medical and health data:
typescriptinterface HealthcareResource extends ResourceSpec {
  taxonomy: 'healthcare';
  subtype: 'patient' | 'provider' | 'clinical' | 'administrative';
  compliance?: {
    standards: string[]; // ['HL7', 'FHIR', 'HIPAA']
    privacy: 'public' | 'protected' | 'restricted';
  };
}
Examples:

Patient records
Clinical observations
Provider information
Insurance claims

Extending the Taxonomy
Custom Categories
Add domain-specific categories:
typescript// Education domain
type EducationTaxonomy = ResourceTaxonomy | 'education';

interface EducationResource extends ResourceSpec {
  taxonomy: 'education';
  subtype: 'course' | 'lesson' | 'assessment' | 'credential';
  level?: 'K12' | 'undergraduate' | 'graduate' | 'professional';
}
Composite Resources
Create resources that span multiple taxonomies:
typescriptinterface CompositResource extends ResourceSpec {
  taxonomy: ResourceTaxonomy[];
  primary: ResourceTaxonomy;
  relationships: {
    [key in ResourceTaxonomy]?: string;
  };
}

// Example: A medical imaging study
const imagingStudy: CompositResource = {
  taxonomy: ['healthcare', 'content'],
  primary: 'healthcare',
  type: 'imaging-study',
  name: 'ChestXRay',
  relationships: {
    healthcare: 'clinical observation',
    content: 'DICOM image set'
  }
};
Compliance and Standards
Industry Standards Alignment
Each taxonomy category aligns with relevant industry standards:
CategoryStandardsUIWCAG, WAI-ARIA, Material DesignContentDublin Core, Schema.orgGeospatialOGC, GeoJSON, KMLFinancialISO-4217, XBRL, FIXHealthcareHL7 FHIR, DICOM, ICD-10
Validation
Use the built-in validation system:
typescriptimport { validateTaxonomy } from '@domspec/taxonomy';

const result = validateTaxonomy(myResource);
if (!result.valid) {
  console.error('Validation errors:', result.errors);
}
Best Practices

Choose the Most Specific Category: Always use the most specific taxonomy that fits your resource
Document Extensions: When extending the taxonomy, provide clear documentation
Maintain Compatibility: Extensions should not break existing implementations
Consider Compliance: Ensure your usage aligns with relevant industry standards
Use Composite Resources Sparingly: Only when a resource truly belongs to multiple categories

Migration Guide
From Custom Systems
typescript// Before: Custom categorization
const oldResource = {
  category: 'user-elements',
  type: 'button'
};

// After: DOMSpec Taxonomy
const newResource: ResourceSpec = {
  taxonomy: 'ui',
  type: 'component',
  name: 'Button',
  subtype: 'interactive'
};
Version Compatibility
The taxonomy is designed for forward compatibility:
typescript// Version 1.0
type TaxonomyV1 = 'ui' | 'content' | 'geospatial' | 'financial' | 'healthcare';

// Future versions will extend, not replace
type TaxonomyV2 = TaxonomyV1 | 'education' | 'entertainment';
Tools and Utilities
Taxonomy Browser
Explore the taxonomy interactively:
bashnpx @domspec/cli browse-taxonomy
Code Generation
Generate TypeScript types from taxonomy:
bashnpx @domspec/cli generate-types --taxonomy ui --output ./types
Validation CLI
Validate your resources:
bashnpx @domspec/cli validate ./my-resources/**/*.json
Contributing to the Taxonomy
We welcome contributions! To propose new categories or modifications:

Open an issue describing the use case
Provide examples of resources that would use the category
List any relevant industry standards
Submit a PR with documentation and tests

See our Contributing Guide for details.