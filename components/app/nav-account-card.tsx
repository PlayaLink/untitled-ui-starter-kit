"use client";

import type { FC, ReactNode } from "react";
import { ChevronSelectorVertical, LogOut01, Settings01, User01 } from "@untitledui/icons";
import { Avatar, Dropdown } from "@/components/untitled-ui";
import { cx } from "@/utils/cx";

/**
 * NavAccountCard - User account card for navigation
 *
 * @figma https://www.figma.com/design/BKdSTgTBkVSNMbQ9LipOBb/?node-id=18491:18205
 * @figma-captured 2025-12-26
 * Master component: _Nav account card (from APPLICATION COMPONENTS)
 *
 * Figma Variants:
 * - Type: Simple | Card → Card style (fixed in this implementation)
 * - Open: True | False → Dropdown.Root manages state
 * - Breakpoint: Desktop | Mobile → responsive via Tailwind
 *
 * Nested components:
 * - Avatar label group (with online indicator)
 * - _Nav account card menu item → Dropdown.Item
 * - Buttons/Button utility (chevron-selector-vertical)
 */

export interface NavAccountMenuItem {
  /** Unique identifier for the menu item */
  id: string;
  /** Menu item label */
  label: string;
  /** Icon component */
  icon?: FC<{ className?: string }>;
  /** Click handler */
  onAction?: () => void;
  /** Whether this is a destructive action (e.g., logout) */
  isDestructive?: boolean;
}

interface NavAccountCardProps {
  /** User's display name */
  name: string;
  /** User's email address */
  email: string;
  /** Avatar image source URL */
  avatarSrc?: string;
  /** User's initials (fallback if no image) */
  avatarInitials?: string;
  /** Whether user is online */
  isOnline?: boolean;
  /** Custom menu items (defaults to standard account menu) */
  menuItems?: NavAccountMenuItem[];
  /** Handler when profile/account is selected */
  onAccountClick?: () => void;
  /** Handler when settings is selected */
  onSettingsClick?: () => void;
  /** Handler when logout is selected */
  onLogoutClick?: () => void;
  /** Additional class names */
  className?: string;
}

const defaultMenuItems: NavAccountMenuItem[] = [
  { id: "account", label: "View profile", icon: User01 },
  { id: "settings", label: "Settings", icon: Settings01 },
  { id: "logout", label: "Log out", icon: LogOut01, isDestructive: true },
];

export function NavAccountCard({
  name,
  email,
  avatarSrc,
  avatarInitials,
  isOnline = false,
  menuItems,
  onAccountClick,
  onSettingsClick,
  onLogoutClick,
  className,
}: NavAccountCardProps) {
  const items = menuItems || defaultMenuItems;

  const handleAction = (id: string) => {
    switch (id) {
      case "account":
        onAccountClick?.();
        break;
      case "settings":
        onSettingsClick?.();
        break;
      case "logout":
        onLogoutClick?.();
        break;
      default:
        // Custom menu items should have their own onAction handlers
        const item = items.find((i) => i.id === id);
        item?.onAction?.();
    }
  };

  return (
    <Dropdown.Root>
      <button
        className={cx(
          "group flex w-full cursor-pointer items-center gap-3 rounded-lg p-2 text-left transition duration-100 ease-linear",
          "hover:bg-gray-50 dark:hover:bg-gray-800",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
          className
        )}
      >
        <Avatar
          size="md"
          src={avatarSrc}
          initials={avatarInitials}
          status={isOnline ? "online" : undefined}
          focusable
        />
        <div className="flex flex-1 flex-col overflow-hidden">
          <span className="truncate text-sm font-semibold text-gray-900 dark:text-gray-50">
            {name}
          </span>
          <span className="truncate text-sm text-gray-600 dark:text-gray-400">
            {email}
          </span>
        </div>
        <ChevronSelectorVertical
          className="size-5 shrink-0 text-gray-500 transition group-hover:text-gray-700 dark:text-gray-400 dark:group-hover:text-gray-300"
          aria-hidden="true"
        />
      </button>

      <Dropdown.Popover>
        <Dropdown.Menu onAction={(key) => handleAction(key as string)}>
          {items.map((item, index) => (
            <Dropdown.Item
              key={item.id}
              id={item.id}
              label={item.label}
              icon={item.icon}
              className={item.isDestructive ? "text-error-600 dark:text-error-400" : undefined}
            />
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown.Root>
  );
}

NavAccountCard.displayName = "NavAccountCard";
