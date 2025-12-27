"use client";

import type { FC, ReactNode } from "react";
import { Button } from "@/components/untitled-ui";
import { cx } from "@/utils/cx";

/**
 * NavItem - Navigation item wrapper
 *
 * @figma https://www.figma.com/design/BKdSTgTBkVSNMbQ9LipOBb/?node-id=18491:17895
 * @figma-captured 2025-12-26
 * Master component: _Nav item base (from APPLICATION COMPONENTS)
 *
 * Figma Variants:
 * - Current: True | False → isCurrent: boolean
 * - State: Default | Hover | Focused → CSS handles automatically
 *
 * Figma Structure → React Props:
 * - _Dot (nested) → dot?: boolean
 * - Icon (IMAGE-SVG) → iconLeading?: FC
 * - Text → label: string
 * - Badge (instance) → badge?: ReactNode
 * - chevron-down → iconTrailing?: FC
 */

interface NavItemProps {
  /** The navigation item label */
  label: string;
  /** Icon component to show before the label */
  iconLeading?: FC<{ className?: string }> | ReactNode;
  /** Icon component to show after the label */
  iconTrailing?: FC<{ className?: string }> | ReactNode;
  /** Whether this item is the current/active page */
  isCurrent?: boolean;
  /** Badge content to show after the label */
  badge?: ReactNode;
  /** Whether to show a notification dot */
  dot?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Link href (renders as anchor) */
  href?: string;
  /** Additional class names */
  className?: string;
  /** Disables the nav item */
  isDisabled?: boolean;
}

export function NavItem({
  label,
  iconLeading,
  iconTrailing,
  isCurrent = false,
  badge,
  dot,
  onClick,
  href,
  className,
  isDisabled,
}: NavItemProps) {
  return (
    <Button
      color="tertiary"
      size="md"
      iconLeading={iconLeading}
      iconTrailing={iconTrailing}
      isDisabled={isDisabled}
      onClick={onClick}
      href={href}
      className={cx(
        // Base layout - full width, left-aligned
        "w-full justify-start",
        // Current/active state styling
        isCurrent && "bg-gray-50 text-gray-900 dark:bg-gray-800 dark:text-gray-50",
        // Override text color for non-current items
        !isCurrent && "text-gray-700 dark:text-gray-300",
        className
      )}
    >
      <span className="flex flex-1 items-center gap-2">
        <span className="flex-1">{label}</span>
        {dot && (
          <span className="size-2 rounded-full bg-brand-500" aria-hidden="true" />
        )}
        {badge}
      </span>
    </Button>
  );
}

NavItem.displayName = "NavItem";
