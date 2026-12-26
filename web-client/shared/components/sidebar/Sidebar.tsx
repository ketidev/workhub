
"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/shared/config/navigation";
import type { SidebarProps } from "../../types/sidebar.types";

import styles from "./Sidebar.module.css";

export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  const isActiveRoute = (href: string): boolean => {
  if (pathname === href) {
    return true;
  }

  if (href === "/dashboard") {
    return false;
  }

  const isNestedRoute = pathname.startsWith(`${href}/`);

  const hasMoreSpecificMatch = navigationItems.some(
    (item) =>
      item.href !== href &&
      item.href.startsWith(`${href}/`) &&
      (pathname === item.href ||
        pathname.startsWith(`${item.href}/`))
  );

  return isNestedRoute && !hasMoreSpecificMatch;
};

  return (
    <aside
      id="main-navigation"
      className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}
      aria-label="Main sidebar"
      aria-hidden={!isOpen && undefined}
    >
      <div className={styles.sidebarHeader}>
        <Link
          href="/dashboard"
          className={styles.logo}
          onClick={onClose}
        >
          <span className={styles.logoTitle}>WORKHUB</span>

          <span className={styles.logoSubtitle}>
            Ticket Management System
          </span>
        </Link>

        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close navigation"
          tabIndex={isOpen ? 0 : -1}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Main navigation">
        <ul className={styles.navigation}>
          {navigationItems.map(({ title, href, icon: Icon }) => {
            const isActive = isActiveRoute(href);

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`${styles.navigationLink} ${
                    isActive ? styles.active : ""
                  }`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={onClose}
                >
                  <Icon
                    size={20}
                    strokeWidth={2}
                    aria-hidden="true"
                  />

                  <span>{title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
