/**
 * Untitled UI Component Library
 *
 * Components are copied from https://www.untitledui.com/react/components
 * and customized to use our design tokens.
 *
 * Add new components by:
 * 1. Creating the component file (e.g., button.tsx)
 * 2. Exporting it from this index file
 */

// Export components as they are added
export { Button } from './base/button';
export type { ButtonProps, Props as ButtonPropsUnion } from './base/button';

// RadioGroup components - each Type variant is a separate component
export * as RadioGroup from './base/radio-groups/radio-groups';
export { RadioGroupRadioButton } from './base/radio-groups/radio-group-radio-button';
export { RadioGroupCheckbox } from './base/radio-groups/radio-group-checkbox';
export { RadioGroupIconSimple } from './base/radio-groups/radio-group-icon-simple';
export { RadioGroupIconCard } from './base/radio-groups/radio-group-icon-card';
export { RadioGroupAvatar } from './base/radio-groups/radio-group-avatar';
export { RadioGroupPaymentIcon } from './base/radio-groups/radio-group-payment-icon';

// Tabs
export { Tabs, TabList, TabPanel, Tab } from './application/tabs/tabs';

// Breadcrumbs
export { Breadcrumbs } from './application/breadcrumbs/breadcrumbs';
export { BreadcrumbItem } from './application/breadcrumbs/breadcrumb-item';

// Input
export { Input, InputBase, TextField } from './base/input/input';

// Featured Icon
export { FeaturedIcon } from './base/featured-icon';

// Button Group
export { ButtonGroup, ButtonGroupItem } from './base/button-group';

// Tags
export { TagGroup, TagList, Tag } from './base/tags/tags';
export type { TagItem } from './base/tags/tags';

// Dropdown
export { Dropdown } from './application/dropdown';
