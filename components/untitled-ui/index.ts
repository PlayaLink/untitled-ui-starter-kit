/**
 * Untitled UI Component Library
 *
 * Components installed via CLI: npx untitledui@latest add [component] -o
 * Do not manually edit files in this directory - they will be overwritten.
 */

// =============================================================================
// BASE COMPONENTS
// =============================================================================

// Button
export { Button } from './base/button';
export type { ButtonProps, Props as ButtonPropsUnion } from './base/button';

// Button Group
export { ButtonGroup, ButtonGroupItem } from './base/button-group';

// Checkbox
export { Checkbox, CheckboxBase } from './base/checkbox';

// Dropdown
export { Dropdown } from './base/dropdown';

// Avatar
export { Avatar } from './base/avatar/avatar';
export type { AvatarProps } from './base/avatar/avatar';

// Featured Icon
export { FeaturedIcon } from './base/featured-icon';

// Input
export { Input, InputBase, TextField } from './base/input/input';
export { Label } from './base/input/label';
export { HintText } from './base/input/hint-text';

// RadioGroup components - each Type variant is a separate component
export * as RadioGroup from './base/radio-groups/radio-groups';
export { RadioGroupRadioButton } from './base/radio-groups/radio-group-radio-button';
export { RadioGroupCheckbox } from './base/radio-groups/radio-group-checkbox';
export { RadioGroupIconSimple } from './base/radio-groups/radio-group-icon-simple';
export { RadioGroupIconCard } from './base/radio-groups/radio-group-icon-card';
export { RadioGroupAvatar } from './base/radio-groups/radio-group-avatar';
export { RadioGroupPaymentIcon } from './base/radio-groups/radio-group-payment-icon';

// Select
export { Select } from './base/select/select';
export { ComboBox } from './base/select/combobox';
export { MultiSelect } from './base/select/multi-select';
export { SelectItem } from './base/select/select-item';

// Slider
export { Slider } from './base/slider';

// Tags
export { TagGroup, TagList, Tag } from './base/tags/tags';
export type { TagItem } from './base/tags/tags';

// Textarea
export { TextArea, TextAreaBase } from './base/textarea';

// Toggle
export { Toggle, ToggleBase } from './base/toggle';

// Tooltip
export { Tooltip, TooltipTrigger } from './base/tooltip';

// =============================================================================
// APPLICATION COMPONENTS
// =============================================================================

// Breadcrumbs
export { Breadcrumbs } from './application/breadcrumbs/breadcrumbs';
export { BreadcrumbItem } from './application/breadcrumbs/breadcrumb-item';

// Date Picker
export { DatePicker } from './application/date-picker/date-picker';
export { DateRangePicker } from './application/date-picker/date-range-picker';
export { Calendar } from './application/date-picker/calendar';
export { RangeCalendar } from './application/date-picker/range-calendar';

// Empty State
export { EmptyState } from './application/empty-state/empty-state';

// Tabs
export { Tabs, TabList, TabPanel, Tab } from './application/tabs/tabs';

// =============================================================================
// SHARED ASSETS
// =============================================================================

// Background Patterns
export { BackgroundPattern } from './shared-assets/background-patterns';
export type { BackgroundPatternProps } from './shared-assets/background-patterns';

// Illustrations
export { Illustration } from './shared-assets/illustrations';
export type { IllustrationProps } from './shared-assets/illustrations';
