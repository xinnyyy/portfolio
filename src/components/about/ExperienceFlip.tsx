"use client";

import React, { useState } from "react";
import type { About } from "@/types";
import styles from "./ExperienceFlip.module.scss";

type Experience = About["work"]["experiences"][number];

export default function ExperienceFlip({ experiences }: { experiences: Experience[] }) {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (index: number) => setOpen((current) => (current === index ? null : index));

  return (
    <div className={styles.grid}>
      {experiences.map((experience, index) => {
        const isOpen = open === index;
        return (
          <div
            key={`${experience.company}-${index}`}
            className={styles.scene}
            style={{ "--accent": experience.accent ?? "#4f7cff" } as React.CSSProperties}
          >
            <div
              role="button"
              tabIndex={0}
              aria-pressed={isOpen}
              aria-label={`${experience.company}: ${isOpen ? "hide" : "show"} details`}
              className={`${styles.card} ${isOpen ? styles.flipped : ""}`}
              onClick={() => toggle(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  toggle(index);
                }
              }}
            >
              <div className={`${styles.face} ${styles.front}`}>
                {experience.images?.[0] ? (
                  <div className={styles.frontImageWrap}>
                    <img
                      className={styles.frontImage}
                      src={experience.images[0].src}
                      alt={experience.images[0].alt}
                    />
                  </div>
                ) : (
                  <div className={styles.frontImageWrap}>
                    <span className={styles.imageFallback}>{experience.company}</span>
                  </div>
                )}
                <div className={styles.frontInfo}>
                  <div className={styles.frontInfoHeader}>
                    <span className={styles.timeframe}>{experience.timeframe}</span>
                    {experience.logo && (
                      <div
                        className={`${styles.logoTile} ${experience.logoSize === "large" ? styles.logoTileLarge : styles.logoTileSmall}`}
                      >
                        <img src={experience.logo} alt={`${experience.company} logo`} className={styles.logo} />
                      </div>
                    )}
                  </div>
                  <div className={styles.frontText}>
                    <h3 className={styles.company}>{experience.company}</h3>
                    <p className={styles.role}>{experience.role}</p>
                  </div>
                  <div className={styles.frontFooter}>
                    <span className={styles.hint}>Click to view details &rarr;</span>
                  </div>
                </div>
              </div>

              <div className={`${styles.face} ${styles.back}`}>
                <div className={styles.backHeader}>
                  <h3 className={styles.backTitle}>{experience.company}</h3>
                  <span className={styles.hint}>Click to close</span>
                </div>
                <ul className={styles.bullets}>
                  {experience.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
