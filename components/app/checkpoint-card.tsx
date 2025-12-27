"use client";

import type { FC, ReactNode } from "react";
import { DotsHorizontal } from "@untitledui/icons";
import { Button, Dropdown } from "@/components/untitled-ui";
import { cx } from "@/utils/cx";

/**
 * CheckpointCard - Card for displaying inspection checkpoints
 *
 * @figma https://www.figma.com/design/bF7Z2UGW0rx48wlc3r30tO/?node-id=17503:29330
 * @figma-captured 2025-12-26
 * Master component: Checkpoint Card (from MARKETING WEBSITE COMPONENTS)
 *
 * Figma Variants:
 * - Type: Card | Add new → type: "card" | "add-new"
 * - Orientation: Vertical | Horizontal → orientation: "horizontal" | "vertical"
 * - Breakpoint: Desktop | Mobile → responsive via Tailwind
 *
 * Figma Structure → React Props:
 * - Image → imageSrc?: string, imageAlt?: string
 * - Heading → title: string
 * - Supporting text → description?: string
 * - Categories (Badge instances) → statusBadge?: ReactNode
 * - dots-horizontal icon → actions?: CheckpointCardAction[]
 * - Toggle (in horizontal) → toggle controls (not implemented)
 */

interface CheckpointCardAction {
  /** Unique identifier */
  id: string;
  /** Action label */
  label: string;
  /** Icon component */
  icon?: FC<{ className?: string }>;
  /** Click handler */
  onAction?: () => void;
  /** Whether this is a destructive action */
  isDestructive?: boolean;
}

interface CheckpointCardProps {
  /** Card title */
  title: string;
  /** Card description or supporting text */
  description?: string;
  /** Image source URL */
  imageSrc?: string;
  /** Image alt text */
  imageAlt?: string;
  /** Status badge(s) to display */
  statusBadge?: ReactNode;
  /** Card orientation */
  orientation?: "horizontal" | "vertical";
  /** Additional metadata (e.g., date, count) */
  metadata?: ReactNode;
  /** Actions dropdown items */
  actions?: CheckpointCardAction[];
  /** Click handler for the card */
  onClick?: () => void;
  /** Link href for the card */
  href?: string;
  /** Additional class names */
  className?: string;
}

export function CheckpointCard({
  title,
  description,
  imageSrc,
  imageAlt,
  statusBadge,
  orientation = "horizontal",
  metadata,
  actions,
  onClick,
  href,
  className,
}: CheckpointCardProps) {
  const isHorizontal = orientation === "horizontal";

  const cardContent = (
    <>
      {/* Image */}
      {imageSrc && (
        <div
          className={cx(
            "shrink-0 overflow-hidden bg-gray-100 dark:bg-gray-800",
            isHorizontal
              ? "h-24 w-24 rounded-lg sm:h-32 sm:w-32"
              : "aspect-video w-full rounded-t-xl"
          )}
        >
          <img
            src={imageSrc}
            alt={imageAlt || title}
            className="size-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div
        className={cx(
          "flex flex-1 flex-col gap-2",
          isHorizontal ? "min-w-0 py-1" : "p-4"
        )}
      >
        {/* Header row with title and actions */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-1 flex-col gap-1">
            <h3 className="truncate text-sm font-semibold text-gray-900 dark:text-white">
              {title}
            </h3>
            {description && (
              <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                {description}
              </p>
            )}
          </div>

          {/* Actions dropdown */}
          {actions && actions.length > 0 && (
            <Dropdown.Root>
              <Button
                color="tertiary"
                size="sm"
                iconLeading={DotsHorizontal}
                className="shrink-0"
                aria-label="More actions"
              />
              <Dropdown.Popover>
                <Dropdown.Menu
                  onAction={(key) => {
                    const action = actions.find((a) => a.id === key);
                    action?.onAction?.();
                  }}
                >
                  {actions.map((action) => (
                    <Dropdown.Item
                      key={action.id}
                      id={action.id}
                      label={action.label}
                      icon={action.icon}
                      className={
                        action.isDestructive
                          ? "text-error-600 dark:text-error-400"
                          : undefined
                      }
                    />
                  ))}
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown.Root>
          )}
        </div>

        {/* Footer with status and metadata */}
        {(statusBadge || metadata) && (
          <div className="flex flex-wrap items-center gap-2">
            {statusBadge}
            {metadata && (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {metadata}
              </span>
            )}
          </div>
        )}
      </div>
    </>
  );

  const commonClasses = cx(
    "group rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950",
    "shadow-xs transition duration-100 ease-linear",
    isHorizontal ? "flex gap-4 p-4" : "flex flex-col",
    (onClick || href) && "cursor-pointer hover:shadow-sm hover:border-gray-300 dark:hover:border-gray-700",
    className
  );

  if (href) {
    return (
      <a href={href} className={commonClasses}>
        {cardContent}
      </a>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cx(commonClasses, "text-left w-full")}>
        {cardContent}
      </button>
    );
  }

  return <div className={commonClasses}>{cardContent}</div>;
}

CheckpointCard.displayName = "CheckpointCard";
