import {
  Avatar,
  Button,
  Column,
  Heading,
  Icon,
  Tag,
  Text,
  Meta,
  Schema,
  Row,
} from "@once-ui-system/core";
import { baseURL, about, person, social } from "@/resources";
import TableOfContents from "@/components/about/TableOfContents";
import ExperienceFlip from "@/components/about/ExperienceFlip";
import styles from "@/components/about/about.module.scss";
export async function generateMetadata() {
  return Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });
}

export default function About() {
  const structure = [
    {
      title: about.intro.title,
      display: about.intro.display,
      items: [],
    },
    {
      title: about.work.title,
      display: about.work.display,
      items: about.work.experiences.map((experience) => experience.company),
    },
    {
      title: about.studies.title,
      display: about.studies.display,
      items: about.studies.institutions.map((institution) => institution.name),
    },
    {
      title: about.technical.title,
      display: about.technical.display,
      items: about.technical.skills.map((skill) => skill.title),
    },
    {
      title: about.softSkills.title,
      display: about.softSkills.display,
      items: [],
    },
  ];
  return (
    <Column maxWidth="xl" fillWidth>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      {about.tableOfContent.display && (
        <div className={`${styles.fullWidth} ${styles.outlineWrap}`}>
          <TableOfContents structure={structure} />
        </div>
      )}
      <section className={`${styles.fullWidth} ${styles.heroGrid}`}>
        <div className={styles.heroCopy} id={about.intro.title}>
          <div className={styles.profileHeader}>
            {about.avatar.display && <Avatar src={person.avatar} size="xl" />}
            <div className={styles.profileMeta}>
              <span className={styles.eyebrow}>PORTFOLIO / DATA ANALYTICS</span>
              <Heading variant="display-strong-l">{person.name}</Heading>
              <Text variant="body-default-l" onBackground="neutral-weak">
                {person.role}
              </Text>
              <Row wrap gap="8" vertical="center" className={styles.profileDetails}>
                <Row gap="4" vertical="center">
                  <Icon onBackground="accent-weak" name="globe" />
                  <Text variant="body-default-s">{person.location}</Text>
                </Row>
                {person.languages?.map((language) => (
                  <Tag key={language} size="s" variant="neutral">
                    {language}
                  </Tag>
                ))}
              </Row>
            </div>
          </div>

          <div className={styles.heroActions}>
            {about.calendar.display && (
              <Button href={about.calendar.link} prefixIcon="calendar" variant="secondary" size="m">
                Schedule a call
              </Button>
            )}
            <Button href="/resume.pdf" download="XinYi_Ho_Resume.pdf" prefixIcon="document" variant="primary" size="m">
              Download resume
            </Button>
          </div>

          {social.length > 0 && (
            <Row wrap gap="8" className={styles.socialLinks}>
              {social.map((item) => (
                <Button
                  key={item.name}
                  href={item.link}
                  prefixIcon={item.icon}
                  label={item.name}
                  size="s"
                  variant="tertiary"
                />
              ))}
            </Row>
          )}

          {about.intro.display && (
            <div className={styles.introText}>
              <span className={styles.eyebrow}>A LITTLE ABOUT ME</span>
              <div>{about.intro.description}</div>
            </div>
          )}
        </div>

        {about.intro.images && about.intro.images.length > 0 && (
          <div className={styles.galleryPanel}>
            <div className={styles.galleryHeading}>
              <span className={styles.eyebrow}>TEACHING &amp; LEARNING</span>
              <span className={styles.galleryCount}>{String(about.intro.images.length).padStart(2, "0")} photos</span>
            </div>
            <div className={styles.galleryGrid}>
              {about.intro.images.map((image, index) => (
                <figure
                  key={image.src}
                  className={`${styles.galleryItem} ${index === 0 ? styles.galleryLead : styles.galleryDetail}`}
                >
                  <img src={image.src} alt={image.alt} className={styles.galleryImage} />
                </figure>
              ))}
            </div>
            <p className={styles.galleryCaption}>Learning is better when it’s shared.</p>
          </div>
        )}
      </section>

      {about.work.display && (
        <section className={styles.fullWidth}>
          <Heading as="h2" id={about.work.title} variant="display-strong-s" className={styles.sectionTitle}>
            {about.work.title}
          </Heading>
          <ExperienceFlip experiences={about.work.experiences} />
        </section>
      )}

      <div className={styles.fullWidth}>
        <div className={styles.infoGrid}>
          {about.studies.display && (
            <section className={styles.panel}>
              <Heading as="h2" id={about.studies.title} variant="display-strong-s" className={styles.sectionTitle}>
                {about.studies.title}
              </Heading>
              <Column fillWidth gap="l">
                {about.studies.institutions.map((institution, index) => (
                  <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                    <Text id={institution.name} variant="heading-strong-l">
                      {institution.name}
                    </Text>
                    <Text variant="heading-default-xs" onBackground="neutral-weak">
                      {institution.description}
                    </Text>
                  </Column>
                ))}
              </Column>
            </section>
          )}

          {about.softSkills.display && (
            <section className={styles.panel}>
              <Heading as="h2" id={about.softSkills.title} variant="display-strong-s" className={styles.sectionTitle}>
                {about.softSkills.title}
              </Heading>
              <Row wrap gap="8">
                {about.softSkills.skills.map((skill) => (
                  <Tag key={skill} size="m" variant="neutral">
                    {skill}
                  </Tag>
                ))}
              </Row>
            </section>
          )}
        </div>
      </div>

      {about.technical.display && (
        <section className={styles.fullWidth}>
          <Heading as="h2" id={about.technical.title} variant="display-strong-s" className={styles.sectionTitle}>
            {about.technical.title}
          </Heading>
          <div className={styles.infoGrid}>
            {about.technical.skills.map((skill, index) => (
              <div key={`${skill.title}-${index}`} className={styles.panel}>
                <Text id={skill.title} variant="heading-strong-l">
                  {skill.title}
                </Text>
                {skill.description && (
                  <Text variant="body-default-m" onBackground="neutral-weak" marginTop="4">
                    {skill.description}
                  </Text>
                )}
                {skill.tags && skill.tags.length > 0 && (
                  <Row wrap gap="8" paddingTop="16">
                    {skill.tags.map((tag, tagIndex) => (
                      <Tag key={`${skill.title}-${tagIndex}`} size="l" prefixIcon={tag.icon}>
                        {tag.name}
                      </Tag>
                    ))}
                  </Row>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </Column>
  );
}