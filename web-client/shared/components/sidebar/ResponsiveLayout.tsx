
"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

import styles from "./ResponsiveLayout.module.css";
import Sidebar from "./Sidebar";

import type { ResponsiveLayoutProps } from "../../types/responsive-layout.types";

export default function ResponsiveLayout({
  children,
}: ResponsiveLayoutProps) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div className={styles.layout}>
      <Sidebar
        isOpen={isOpen}
        onClose={closeMenu}
      />

      {isOpen && (
        <button
          type="button"
          className={styles.backdrop}
          onClick={closeMenu}
          aria-label="Close navigation"
        />
      )}

      <main
        className={`${styles.content} ${
          isOpen ? styles.contentShifted : ""
        }`}
      >
        <div className={styles.mobileToolbar}>
          <button
            type="button"
            className={`${styles.menuButton} ${
              isOpen ? styles.menuButtonHidden : ""
            }`}
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation"
            aria-expanded={isOpen}
            aria-controls="main-navigation"
            tabIndex={isOpen ? -1 : 0}
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.pageContent}>
          {children}
        </div>
      </main>
    </div>
  );
}
