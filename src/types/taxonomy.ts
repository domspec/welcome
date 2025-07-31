/**
 * @fileoverview DOMSpec Core Taxonomy Definitions
 * @module @domspec/taxonomy
 * @version 1.0.0
 */

/**
 * Core resource taxonomy categories for DOMSpec
 * @description These are the foundational categories that all DOMSpec-compliant systems should support
 */
export type ResourceTaxonomy = 
  | 'ui'         // User interface elements and components
  | 'content'    // Content and media resources
  | 'geospatial' // Location-based and mapping data
  | 'financial'  // Financial and monetary resources
  | 'healthcare' // Health and medical data

/**
 * Extended taxonomy type for custom domains
 * @template T - Additional taxonomy categories
 */
export type ExtendedTaxonomy<T extends string> = ResourceTaxonomy | T;

/**
 * Base resource specification interface
 */
export interface ResourceSpec<T extends string = ResourceTaxonomy> {
  /** The taxonomy category this resource belongs to */
  taxonomy: T;
  
  /** The specific type within the taxonomy */
  type: string;
  
  /** Human-readable name for the resource */
  name: string;
  
  /** Optional description of the resource */
  description?: string;
  
  /** Resource properties/attributes */
  props?: Record<string, any>;
  
  /** Available methods/actions */
  methods?: string[];
  
  /** Events this resource can emit */
  events?: string[];
  
  /** Metadata about the resource */
  metadata?: ResourceMetadata;
}

/**
 * Resource metadata interface
 */
export interface ResourceMetadata {
  /** Resource version */
  version?: string;
  
  /** Creation timestamp */
  created?: Date;
  
  /** Last modification timestamp */
  modified?: Date;
  
  /** Resource author/owner */
  author?: string;
  
  /** License information */
  license?: string;
  
  /** Tags for categorization */
  tags?: string[];
  
  /** Compliance standards */
  compliance?: string[];
}

/**
 * UI-specific resource interface
 */
export interface UIResource extends ResourceSpec<'ui'> {
  taxonomy: 'ui';
  subtype: 'component' | 'layout' | 'theme' | 'animation';
  
  /** Accessibility specifications */
  accessibility?: {
    role: string;
    aria: Record<string, any>;
    wcag?: string;
  };
  
  /** Responsive behavior */
  responsive?: {
    breakpoints: string[];
    behavior: 'stack' | 'hide' | 'resize';
  };
}

/**
 * Content-specific resource interface
 */
export interface ContentResource extends ResourceSpec<'content'> {
  taxonomy: 'content';
  subtype: 'article' | 'media' | 'document' | 'dataset';
  
  /** Content metadata */
  contentMetadata?: {
    mimeType?: string;
    size?: number;
    duration?: number;
    language?: string;
  };
}

/**
 * Geospatial-specific resource interface
 */
export interface GeospatialResource extends ResourceSpec<'geospatial'> {
  taxonomy: 'geospatial';
  subtype: 'location' | 'route' | 'boundary' | 'feature';
  
  /** Coordinate information */
  coordinates?: {
    lat: number;
    lng: number;
    altitude?: number;
  };
  
  /** Coordinate reference system */
  crs?: string;
  
  /** Geometric properties */
  geometry?: {
    type: 'Point' | 'LineString' | 'Polygon' | 'MultiPoint' | 'MultiLineString' | 'MultiPolygon';
    coordinates: number[] | number[][] | number[][][];
  };
}

/**
 * Financial-specific resource interface
 */
export interface FinancialResource extends ResourceSpec<'financial'> {
  taxonomy: 'financial';
  subtype: 'transaction' | 'account' | 'report' | 'instrument';
  
  /** Financial compliance */
  compliance?: {
    standards: string[]; // e.g., ['ISO-4217', 'GAAP', 'SOX']
    jurisdiction?: string;
    auditTrail?: boolean;
  };
  
  /** Currency information */
  currency?: {
    code: string; // ISO 4217 code
    symbol?: string;
    precision?: number;
  };
}

/**
 * Healthcare-specific resource interface
 */
export interface HealthcareResource extends ResourceSpec<'healthcare'> {
  taxonomy: 'healthcare';
  subtype: 'patient' | 'provider' | 'clinical' | 'administrative';
  
  /** Healthcare compliance */
  compliance?: {
    standards: string[]; // e.g., ['HL7', 'FHIR', 'HIPAA']
    privacy: 'public' | 'protected' | 'restricted';
    consent?: boolean;
  };
  
  /** Clinical coding */
  coding?: {
    system: string;
    code: string;
    display?: string;
  }[];
}

/**
 * Composite resource for multi-taxonomy resources
 */
export interface CompositeResource<T extends string = ResourceTaxonomy> extends ResourceSpec<T> {
  /** All applicable taxonomies */
  taxonomy: T | T[];
  
  /** Primary taxonomy */
  primary: T;
  
  /** Relationships to each taxonomy */
  relationships?: Record<T, string>;
}

/**
 * Type guard for UI resources
 */
export function isUIResource(resource: ResourceSpec): resource is UIResource {
  return resource.taxonomy === 'ui';
}

/**
 * Type guard for Content resources
 */
export function isContentResource(resource: ResourceSpec): resource is ContentResource {
  return resource.taxonomy === 'content';
}

/**
 * Type guard for Geospatial resources
 */
export function isGeospatialResource(resource: ResourceSpec): resource is GeospatialResource {
  return resource.taxonomy === 'geospatial';
}

/**
 * Type guard for Financial resources
 */
export function isFinancialResource(resource: ResourceSpec): resource is FinancialResource {
  return resource.taxonomy === 'financial';
}

/**
 * Type guard for Healthcare resources
 */
export function isHealthcareResource(resource: ResourceSpec): resource is HealthcareResource {
  return resource.taxonomy === 'healthcare';
}

/**
 * Validation result interface
 */
export interface ValidationResult {
  valid: boolean;
  errors?: string[];
  warnings?: string[];
}

/**
 * Validate a resource specification
 */
export function validateResourceSpec(resource: ResourceSpec): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Required fields
  if (!resource.taxonomy) {
    errors.push('Resource must have a taxonomy');
  }
  
  if (!resource.type) {
    errors.push('Resource must have a type');
  }
  
  if (!resource.name) {
    errors.push('Resource must have a name');
  }
  
  // Recommendations
  if (!resource.description) {
    warnings.push('Resource should have a description');
  }
  
  if (!resource.metadata?.version) {
    warnings.push('Resource should specify a version');
  }
  
  return {
    valid: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined,
    warnings: warnings.length > 0 ? warnings : undefined,
  };
}

/**
 * Create a typed resource factory
 */
export function createResource<T extends ResourceTaxonomy>(
  taxonomy: T,
  type: string,
  name: string,
  props?: Partial<ResourceSpec<T>>
): ResourceSpec<T> {
  return {
    taxonomy,
    type,
    name,
    ...props,
    metadata: {
      created: new Date(),
      version: '1.0.0',
      ...props?.metadata,
    },
  };
}

/**
 * Registry for managing resource specifications
 */
export class ResourceRegistry<T extends string = ResourceTaxonomy> {
  private resources: Map<string, ResourceSpec<T>> = new Map();
  
  /**
   * Register a resource specification
   */
  register(resource: ResourceSpec<T>): void {
    const key = `${resource.taxonomy}:${resource.type}:${resource.name}`;
    this.resources.set(key, resource);
  }
  
  /**
   * Get a resource specification
   */
  get(taxonomy: T, type: string, name: string): ResourceSpec<T> | undefined {
    const key = `${taxonomy}:${type}:${name}`;
    return this.resources.get(key);
  }
  
  /**
   * Get all resources of a specific taxonomy
   */
  getByTaxonomy(taxonomy: T): ResourceSpec<T>[] {
    return Array.from(this.resources.values()).filter(
      resource => resource.taxonomy === taxonomy
    );
  }
  
  /**
   * Get all registered resources
   */
  getAll(): ResourceSpec<T>[] {
    return Array.from(this.resources.values());
  }
  
  /**
   * Clear the registry
   */
  clear(): void {
    this.resources.clear();
  }
}

// Export everything for convenience
export default {
  ResourceTaxonomy,
  ExtendedTaxonomy,
  ResourceSpec,
  UIResource,
  ContentResource,
  GeospatialResource,
  FinancialResource,
  HealthcareResource,
  CompositeResource,
  isUIResource,
  isContentResource,
  isGeospatialResource,
  isFinancialResource,
  isHealthcareResource,
  validateResourceSpec,
  createResource,
  ResourceRegistry,
};