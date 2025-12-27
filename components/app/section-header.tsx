"use client";

import type { ReactNode } from "react";
import { Tabs, TabList, Tab } from "@/components/untitled-ui";
import { cx } from "@/utils/cx";

/**
 * SectionHeader - Section header with tabs and actions
 *
 * @figma https://www.figma.com/design/BKdSTgTBkVSNMbQ9LipOBb/?node-id=18491:11488
 * @figma-captured 2025-12-26
 * Master component: Section header (from APPLICATION COMPONENTS)
 *
 * Figma Variants:
 * - Tabs: True | False → tabs prop presence
 * - Type: Buttons → tabType: "button-brand" | "button-gray" | "button-border" | "underline"
 * - Breakpoint: Desktop | Mobile → responsive via Tailwind
 *
 * Figma Structure → React Props:
 * - Horizontal tabs → tabs: SectionTab[], tabType, tabSize
 * - Actions → actions?: ReactNode
 * - Divider → rendered automatically (not in current impl)
 */

export interface SectionTab {
  /** Unique identifier */
  id: string;
  /** Tab label */
  label: string;
  /** Badge count */
  badge?: number | string;
}

interface SectionHeaderProps {
  /** Tab items */
  tabs?: SectionTab[];
  /** Currently selected tab ID */
  selectedTab?: string;
  /** Callback when tab changes */
  onTabChange?: (tabId: string) => void;
  /** Tab list type/style */
  tabType?: "button-brand" | "button-gray" | "button-border" | "underline";
  /** Tab size */
  tabSize?: "sm" | "md";
  /** Actions to display (e.g., buttons) */
  actions?: ReactNode;
  /** Additional class names */
  className?: string;
}

export function SectionHeader({
  tabs,
  selectedTab,
  onTabChange,
  tabType = "underline",
  tabSize = "sm",
  actions,
  className,
}: SectionHeaderProps) {
  const hasTabs = tabs && tabs.length > 0;

  return (
    <div
      className={cx(
        "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      {/* Tabs */}
      {hasTabs && (
        <Tabs
          selectedKey={selectedTab}
          onSelectionChange={(key) => onTabChange?.(key as string)}
          className="flex-1"
        >
          <TabList
            items={tabs}
            type={tabType}
            size={tabSize}
          >
            {(item) => (
              <Tab key={item.id} id={item.id} badge={item.badge}>
                {item.label}
              </Tab>
            )}
          </TabList>
        </Tabs>
      )}

      {/* Actions */}
      {actions && (
        <div className="flex shrink-0 items-center gap-3">
          {actions}
        </div>
      )}
    </div>
  );
}

SectionHeader.displayName = "SectionHeader";
