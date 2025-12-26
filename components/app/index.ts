/**
 * App-specific components
 *
 * This directory contains:
 * - Composed components (built using untitled-ui primitives)
 * - Custom components (built from scratch with Tailwind)
 * - Forked components (modified copies of untitled-ui components)
 *
 * Rules:
 * - Never modify components in ../untitled-ui/ directly
 * - If you need to customize a base component, copy it here and rename
 * - Document any forks with @forked-from comment
 */

// =============================================================================
// BASE WRAPPERS (map to internal Figma components)
// =============================================================================

// NavItem - wraps Button, maps to _Nav item base
export { NavItem } from "./nav-item";

// NavAccountCard - wraps Avatar + Dropdown, maps to _Nav account card
export { NavAccountCard } from "./nav-account-card";
export type { NavAccountMenuItem } from "./nav-account-card";

// CompanyLogo - maps to Company logo
export { CompanyLogo } from "./company-logo";

// =============================================================================
// COMPOSITE COMPONENTS
// =============================================================================

// SidebarNav - composes NavItem, NavAccountCard, CompanyLogo
export { SidebarNav } from "./sidebar-nav";
export type { SidebarNavItem } from "./sidebar-nav";

// PageHeader - composes Breadcrumbs
export { PageHeader } from "./page-header";
export type { BreadcrumbItemConfig } from "./page-header";

// SectionHeader - composes Tabs + actions
export { SectionHeader } from "./section-header";
export type { SectionTab } from "./section-header";

// CheckpointCard - card for inspection checkpoints
export { CheckpointCard } from "./checkpoint-card";
