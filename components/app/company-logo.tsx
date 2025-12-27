"use client";

import type { FC, ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * CompanyLogo - Company logo display component
 *
 * @figma https://www.figma.com/design/q1fr2PSnNHSEakZhUDZi6j/?node-id=7531:71186
 * @figma-captured 2025-12-26
 * Master component: Company logo (from Untitled UI Design System)
 *
 * Figma Variants:
 * - Company: BenchMarkr | ... → companyName: string
 * - Style: Default | Badge → size prop (simplified)
 * - Dark mode: True | False → auto via Tailwind dark mode
 *
 * Figma Structure → React Props:
 * - Logomark (IMAGE-SVG) → logomark?: FC | ReactNode | string
 * - Text → companyName: string, showText: boolean
 */

interface CompanyLogoProps {
  /** Company name to display */
  companyName?: string;
  /** Logomark as a component, ReactNode, or image URL */
  logomark?: FC<{ className?: string }> | ReactNode | string;
  /** Whether to show the company name text */
  showText?: boolean;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Click handler */
  onClick?: () => void;
  /** Link href */
  href?: string;
  /** Additional class names */
  className?: string;
}

const sizeStyles = {
  sm: {
    root: "gap-2",
    logomark: "size-6",
    text: "text-lg font-bold",
  },
  md: {
    root: "gap-2.5",
    logomark: "size-8",
    text: "text-xl font-bold",
  },
  lg: {
    root: "gap-3",
    logomark: "size-10",
    text: "text-2xl font-bold",
  },
};

export function CompanyLogo({
  companyName = "Company",
  logomark,
  showText = true,
  size = "md",
  onClick,
  href,
  className,
}: CompanyLogoProps) {
  const styles = sizeStyles[size];

  const renderLogomark = () => {
    if (!logomark) {
      // Default placeholder logomark
      return (
        <div
          className={cx(
            styles.logomark,
            "flex items-center justify-center rounded-lg bg-brand-600 text-white font-bold"
          )}
        >
          {companyName.charAt(0).toUpperCase()}
        </div>
      );
    }

    if (typeof logomark === "string") {
      // Image URL
      return (
        <img
          src={logomark}
          alt={`${companyName} logo`}
          className={cx(styles.logomark, "object-contain")}
        />
      );
    }

    if (typeof logomark === "function") {
      // Component
      const LogoComponent = logomark;
      return <LogoComponent className={styles.logomark} />;
    }

    // ReactNode
    return logomark;
  };

  const content = (
    <>
      {renderLogomark()}
      {showText && (
        <span className={cx(styles.text, "text-gray-900 dark:text-white")}>
          {companyName}
        </span>
      )}
    </>
  );

  const commonClasses = cx(
    "inline-flex items-center",
    styles.root,
    "transition duration-100 ease-linear",
    (onClick || href) && "cursor-pointer hover:opacity-80",
    className
  );

  if (href) {
    return (
      <a href={href} className={commonClasses}>
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={commonClasses}>
        {content}
      </button>
    );
  }

  return <div className={commonClasses}>{content}</div>;
}

CompanyLogo.displayName = "CompanyLogo";
