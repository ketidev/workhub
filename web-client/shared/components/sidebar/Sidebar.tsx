
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/shared/config/navigation";
import type { SidebarProps } from "../../types/sidebar.types";

import styles from "./Sidebar.module.css";

export default function Sidebar({
  isOpen,
  onNavigate,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
        id="main-navigation"
        className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}
        aria-label="Main sidebar"
      >
      <Link
        href="/dashboard"
        className={styles.logo}
        onClick={onNavigate}
      >
        <span className={styles.logoTitle}>WORKHUB</span>
        <span className={styles.logoSubtitle}>
          Ticket Management System
        </span>
      </Link>

      <nav aria-label="Main navigation">
        <ul className={styles.navigation}>
          {navigationItems.map(({ title, href, icon: Icon }) => {
            const isActive = pathname === href;

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`${styles.navigationLink} ${
                    isActive ? styles.active : ""
                  }`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={onNavigate}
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
