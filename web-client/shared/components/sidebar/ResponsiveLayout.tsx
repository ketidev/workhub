
"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

import styles from "./ResponsiveLayout.module.css";
import Sidebar from "./Sidebar";

interface ResponsiveLayoutProps {
  children: React.ReactNode;
}

export default function ResponsiveLayout({
  children,
}: ResponsiveLayoutProps) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  const openMenu = () => {
    setIsOpen(true);
  };

  return (
    <div className={styles.layout}>
      <Sidebar
        isOpen={isOpen}
        onClose={closeMenu}
      />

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
            onClick={openMenu}
            aria-label="Open navigation"
            aria-expanded={isOpen}
            aria-controls="main-navigation"
            tabIndex={isOpen ? -1 : 0}
          >
            <Menu size={24} />
          </button>
        </div>

        <div className={styles.pageContent}>
          {children}
        </div>
      </main>
    </div>
  );
}
