
"use client";

import { Menu, X } from "lucide-react";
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

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div className={styles.layout}>
      <Sidebar
        isOpen={isOpen}
        onNavigate={closeMenu}
      />

      <main
        className={`${styles.content} ${
          isOpen ? styles.contentShifted : ""
        }`}
      >
        <div className={styles.mobileToolbar}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={toggleMenu}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls="main-navigation"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className={styles.pageContent}>
          {children}
        </div>
      </main>
    </div>
  );
}
