"use client";

import styles from "./about.module.scss";

interface TableOfContentsProps {
  structure: {
    title: string;
    display: boolean;
    items: string[];
  }[];
}

export default function TableOfContents({ structure }: TableOfContentsProps) {
  const sections = structure.filter((section) => section.display);

  if (!sections.length) return null;

  return (
    <nav className={styles.outlineNav} aria-label="Page sections">
      {sections.map((section) => (
        <a key={section.title} href={`#${section.title}`} className={styles.outlineLink}>
          {section.title}
        </a>
      ))}
    </nav>
  );
}
