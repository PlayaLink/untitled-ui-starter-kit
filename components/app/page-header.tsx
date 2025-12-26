"use client";

import type { ReactNode } from "react";
import { Breadcrumbs, BreadcrumbItem, Button } from "@/components/untitled-ui";
import { cx } from "@/utils/cx";

/**
 * PageHeader - Page header with breadcrumbs, title, and actions
 *
 * @figma https://www.figma.com/design/fGCyesc62FiaKpZszfOW2J/?node-id=72:3622
 * Maps to Figma component: Page header (componentSetId: 72:3622)
 *
 * Properties mapped:
 * - Style → Banner simple (default)
 * - Breakpoint → responsive via Tailwind
 *
 * Structure:
 * - Breadcrumbs (optional)
 * - Title + supporting text
 * - Actions (buttons)
 */

export interface BreadcrumbItemConfig {
  /** Unique identifier */
  id: string;
  /** Breadcrumb label */
  label: string;
  /** Link href (omit for current page - React Aria determines current status automatically) */
  href?: string;
}

interface PageHeaderProps {
  /** Page title */
  title: string;
  /** Supporting text / description */
  supportingText?: string;
  /** Breadcrumb items */
  breadcrumbs?: BreadcrumbItemConfig[];
  /** Breadcrumb divider style */
  breadcrumbDivider?: "chevron" | "slash";
  /** Actions to display (e.g., buttons) */
  actions?: ReactNode;
  /** Additional class names */
  className?: string;
}

export function PageHeader({
  title,
  supportingText,
  breadcrumbs,
  breadcrumbDivider = "chevron",
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header className={cx("flex flex-col gap-5 pb-5", className)}>
      {/* Breadcrumbs */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumbs divider={breadcrumbDivider} type="button">
          {breadcrumbs.map((item) => (
            <BreadcrumbItem key={item.id} href={item.href}>
              {item.label}
            </BreadcrumbItem>
          ))}
        </Breadcrumbs>
      )}

      {/* Title row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        {/* Title and supporting text */}
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h1>
          {supportingText && (
            <p className="text-base text-gray-600 dark:text-gray-400">
              {supportingText}
            </p>
          )}
        </div>

        {/* Actions */}
        {actions && (
          <div className="flex shrink-0 gap-3">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}

PageHeader.displayName = "PageHeader";
