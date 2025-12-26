"use client";

import type { FC, ReactNode } from "react";
import { Button } from "@/components/untitled-ui";
import { cx } from "@/utils/cx";

/**
 * NavItem - Navigation item wrapper
 *
 * @figma https://www.figma.com/design/fGCyesc62FiaKpZszfOW2J/?node-id=2:9020
 * Maps to Figma component: _Nav item base (componentSetId: 2:9020)
 *
 * Properties mapped:
 * - Current → isCurrent prop (controls active styling)
 * - State → handled by CSS (hover, focus)
 * - Icon leading → iconLeading prop
 * - Icon trailing → iconTrailing prop
 * - Badge → badge prop (renders after label)
 * - Dot → dot prop (renders notification dot)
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
