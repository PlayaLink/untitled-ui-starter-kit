"use client";

import type { FC, ReactNode } from "react";
import { cx } from "@/utils/cx";
import { CompanyLogo } from "./company-logo";
import { NavAccountCard, type NavAccountMenuItem } from "./nav-account-card";
import { NavItem } from "./nav-item";

/**
 * SidebarNav - Sidebar navigation component
 *
 * @figma https://www.figma.com/design/fGCyesc62FiaKpZszfOW2J/?node-id=70:3272
 * Maps to Figma component: Sidebar navigation (componentSetId: 70:3272)
 *
 * Properties mapped:
 * - Open → controlled via isOpen prop (for mobile)
 * - Style → Simple style
 * - Breakpoint → responsive via Tailwind
 *
 * Structure:
 * - Header (CompanyLogo)
 * - Primary navigation items
 * - Footer navigation items (settings, support, etc.)
 * - Account card
 */

export interface SidebarNavItem {
  /** Unique identifier */
  id: string;
  /** Navigation item label */
  label: string;
  /** Icon component */
  icon?: FC<{ className?: string }>;
  /** Link href */
  href?: string;
  /** Click handler */
  onClick?: () => void;
  /** Whether this is the current/active page */
  isCurrent?: boolean;
  /** Badge content */
  badge?: ReactNode;
  /** Whether to show notification dot */
  dot?: boolean;
}

interface SidebarNavProps {
  /** Logo configuration */
  logo?: {
    companyName?: string;
    logomark?: FC<{ className?: string }> | ReactNode | string;
    showText?: boolean;
    href?: string;
  };
  /** Primary navigation items (top section) */
  primaryItems: SidebarNavItem[];
  /** Footer navigation items (bottom section, above account) */
  footerItems?: SidebarNavItem[];
  /** Account card configuration */
  account?: {
    name: string;
    email: string;
    avatarSrc?: string;
    avatarInitials?: string;
    isOnline?: boolean;
    menuItems?: NavAccountMenuItem[];
    onAccountClick?: () => void;
    onSettingsClick?: () => void;
    onLogoutClick?: () => void;
  };
  /** Whether the sidebar is open (for mobile) */
  isOpen?: boolean;
  /** Callback when close is requested (for mobile) */
  onClose?: () => void;
  /** Additional class names */
  className?: string;
}

export function SidebarNav({
  logo,
  primaryItems,
  footerItems = [],
  account,
  isOpen,
  onClose,
  className,
}: SidebarNavProps) {
  return (
    <aside
      className={cx(
        "flex h-full w-[280px] flex-col bg-white dark:bg-gray-950",
        "border-r border-gray-200 dark:border-gray-800",
        className
      )}
    >
      {/* Content wrapper */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Navigation section */}
        <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 pt-8">
          {/* Header with logo */}
          <div className="px-2">
            <CompanyLogo
              companyName={logo?.companyName}
              logomark={logo?.logomark}
              showText={logo?.showText}
              href={logo?.href}
            />
          </div>

          {/* Primary navigation */}
          <nav className="flex flex-col gap-1" aria-label="Primary navigation">
            {primaryItems.map((item) => (
              <NavItem
                key={item.id}
                label={item.label}
                iconLeading={item.icon}
                isCurrent={item.isCurrent}
                badge={item.badge}
                dot={item.dot}
                href={item.href}
                onClick={item.onClick}
              />
            ))}
          </nav>
        </div>

        {/* Footer section */}
        <div className="flex flex-col gap-6 border-t border-gray-200 px-4 py-6 dark:border-gray-800">
          {/* Footer navigation items */}
          {footerItems.length > 0 && (
            <nav className="flex flex-col gap-1" aria-label="Secondary navigation">
              {footerItems.map((item) => (
                <NavItem
                  key={item.id}
                  label={item.label}
                  iconLeading={item.icon}
                  isCurrent={item.isCurrent}
                  badge={item.badge}
                  dot={item.dot}
                  href={item.href}
                  onClick={item.onClick}
                />
              ))}
            </nav>
          )}

          {/* Account card */}
          {account && (
            <NavAccountCard
              name={account.name}
              email={account.email}
              avatarSrc={account.avatarSrc}
              avatarInitials={account.avatarInitials}
              isOnline={account.isOnline}
              menuItems={account.menuItems}
              onAccountClick={account.onAccountClick}
              onSettingsClick={account.onSettingsClick}
              onLogoutClick={account.onLogoutClick}
            />
          )}
        </div>
      </div>
    </aside>
  );
}

SidebarNav.displayName = "SidebarNav";
