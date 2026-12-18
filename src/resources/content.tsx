import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";
import React from "react";

const person: Person = {
  firstName: "Xin Yi",
  lastName: "Ho",
  name: `Ho Xin Yi`,
  role: "Aspiring Data Analyst",
  avatar: "/images/avatar.png",
  email: "hohohoxinyi@gmail.com",
  location: "Asia/Singapore", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Chinese"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/xinnyyy",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/ho-xin-yi-2257022a5/",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  image: "/api/og/generate?title=Data%20%C2%B7%20Product%20%C2%B7%20AI",
  label: "Home",
  title: `${person.name} | Data, Product & AI`,
  description: "Turning complex data and user needs into meaningful insights, thoughtful solutions and technology that empowers better decisions.",
  headline: <>Building bridges between design and code</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      I'm Xin Yi, a Data Analytics Intern at{" "}
      <Logo
        dark
        icon="/trademarks/wordmark-dark.svg"
        style={{ display: "inline-flex", top: "0.25em", marginLeft: "-0.25em" }}
      />
      , where I craft intuitive
      <br /> user experiences. After hours, I build my own projects.
    </>
  ),
};

const about: About = {
  path: "/",
  label: "About",
  title: `${person.name} | Data, Product & AI`,
  description: "Turning complex data and user needs into meaningful insights, thoughtful solutions and technology that empowers better decisions.",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://calendar.google.com/calendar/u/4/r/appointment?hl=en-SG&pli=1",
  },


  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        <p className="mb-6">
          Hello! I'm Xin Yi, an aspiring professional at the intersection of Data, Product and AI. I enjoy turning complex data and user needs into meaningful insights, thoughtful solutions and technology that empower people to make better decisions.
        </p>
        <p>
          Beyond technology, I find joy in sharing what I learn. As an educator, I believe teaching is one of the best ways to deepen understanding, whether it's simplifying complex analytical concepts for beginners or helping students discover how technology can inspire creativity. To me, learning, problem-solving and making technology more accessible are what drive me!
        </p>
      </>
    ),
    images: [
      {
        src: "/images/teachingnew1.jpg",
        alt: "Teaching students group activity",
        width: 4,
        height: 5,
      },
      {
        src: "/images/teachingnew2.png",
        alt: "Classroom discussion",
        width: 4,
        height: 3,
      },
      {
        src: "/images/teachingnew3.jpg",
        alt: "Students group photo",
        width: 4,
        height: 3,
      },
    ],
  },
  

  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Tencent",
        timeframe: "Experience",
        role: "Product & Data Analyst",
        logo: "/images/experience/tencent-logo.png",
        logoSize: "large",
        accent: "#0052d9",
        achievements: [
          <>
            Led user research with 35 users across Product and Operation Teams to identify 5 key pain points and define requirements for a data platform.
          </>,
          <>
            Adapted user needs into actionable recommendations for the algorithm team, supporting development of ODC Data platform features and workflows across multiple product iterations.
          </>,
          <>
            Assessed data completeness and AI-agent responses against quality metrics, helping decrease hallucinated or irrelevant outputs by 30% and increase response accuracy to 95%.
          </>,
          <>
            Researched and improved data completeness and quality, analysing AI-agent outputs against predefined metrics to improve relevance, reliability and reduce hallucinations.
          </>,
        ],
        images: [
          {
            src: "/images/experience/tencent-team.png",
            alt: "Tencent Singapore team dinner and dance 2026",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "TikTok (ByteDance)",
        timeframe: "Experience",
        role: "AI Data Operations Intern",
        logo: "/images/experience/tiktok-live-logo.png",
        logoSize: "large",
        accent: "#fe2c55",
        achievements: [
          <>
            Developed operational dashboards to monitor global content moderation performance, surfacing trends and moderator-level anomalies.
          </>,
          <>
            Applied statistical deviation analysis and data validation logic to detect metric manipulation and improve data accuracy.
          </>,
          <>
            Built and deployed a full-stack case management tool (FastAPI, React) with BM25 search and automated workflows, supporting 245+ curated entries.
          </>,
          <>
            Enhanced dashboard usability and reliability through stakeholder-driven improvements, dynamic filtering and pipeline validation.
          </>,
        ],
        images: [
          {
            src: "/images/experience/bytedance-office.png",
            alt: "ByteDance office team photo",
            width: 9,
            height: 12,
          },
        ],
      },
      {
        company: "Rakuten",
        timeframe: "Experience",
        role: "Data Analytics Intern",
        logo: "/images/experience/rakuten-logo.png",
        logoSize: "large",
        accent: "#f5a623",
        achievements: [
          <>
            Analysed large-scale user behaviour and purchase patterns to identify drivers of engagement, retention and customer satisfaction.
          </>,
          <>
            Built SQL/Python datasets and evaluated A/B experiments to measure feature performance and conversion improvements.
          </>,
          <>
            Collaborated with AI teams to evaluate recommendation algorithms and identify optimisation opportunities from user interaction data.
          </>,
          <>
            Developed dashboards and automated analytics workflows using Airflow to support data-driven product decisions.
          </>,
        ],
        images: [
          {
            src: "/images/experience/rakuten-team.png",
            alt: "Rakuten team photo",
            width: 9,
            height: 12,
          },
        ],
      },
      {
        company: "WPP Media",
        timeframe: "2025 - Present",
        role: "Data Analytics Intern",
        achievements: [
          <>
            Built Power BI dashboards that transformed raw market and competitor data into strategic insights used by media planners to optimise multi-market campaign decisions.
          </>,
          <>
            Cleaned, merged and validated large datasets using Excel (PowerQuery) and Python (pandas), automating recurring tasks and significantly reducing processing time.
          </>,
          <>
            Developed a Streamlit application that standardised campaign naming conventions, improving data consistency across teams and reducing downstream QC issues.
          </>,
          <>
            Explored Google Cloud Platform (BigQuery, Cloud Storage) to support scalable data handling, gaining hands-on experience with cloud-native analytics workflows.
          </>,
        ],
        images: [
          {
            src: "/images/experience/wpp-media.png",
            alt: "WPP Media brand artwork",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "LYZA EDUCATION",
        timeframe: "2024 - 2025",
        role: "STEM and Coding Intern",
        accent: "#1479e8",
        achievements: [
          <>
            Conducted exploratory Data Analysis and Statistical Modeling using R Studio, Tableau and SQL, including statistical analysis, exploratory data analysis, and the creation of insightful visualizations for effective ommunication of findings. This contributed to a 58% increase in sign-ups for Programmes
          </>,
          <>
            Improved the social robot Kebbi by Implementing 3 more features, making use of Machine Learning and
            Artificial Intelligence Concepts for it to act as AI Concierge for use in various industries.
          </>,
        ],
        images: [
          {
            src: "/images/experience/lyza-education.png",
            alt: "LYZA Education logo artwork",
            width: 16,
            height: 5,
          },
        ],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "National University of Singapore, 2023-2027",
        description: <>Studying Business Analytics with specialisation in Financial Analytics</>,
      },
      {
        name: "Nanyang Junior College",
        description: <>87.5/90 rank point.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Programming & Data Analysis",
        tags: [
          { name: "Python", icon: "python" },
          { name: "SQL", icon: "sql" },
          { name: "R / RStudio", icon: "rstudio" },
          { name: "Pandas", icon: "python" },
          { name: "Excel" },
          { name: "Data cleaning & transformation" },
          { name: "Exploratory data analysis" },
        ],
      },
      {
        title: "Analytics & Experimentation",
        tags: [
          { name: "Statistical analysis" },
          { name: "A/B testing" },
          { name: "Experiment evaluation" },
          { name: "KPI design & monitoring" },
          { name: "Data quality validation" },
          { name: "User behaviour analysis" },
          { name: "AI-agent response evaluation" },
          { name: "Recommendation analysis" },
        ],
      },
      {
        title: "Dashboards & Data Storytelling",
        tags: [
          { name: "Power BI" },
          { name: "Tableau", icon: "tableau" },
          { name: "Looker Studio", icon: "lookerstudio" },
          { name: "Dashboard design" },
          { name: "Data visualization" },
          { name: "Performance reporting" },
        ],
      },
      {
        title: "Product & Data Engineering",
        tags: [
          { name: "FastAPI", icon: "fastapi" },
          { name: "React", icon: "react" },
          { name: "Vue.js", icon: "vuejs" },
          { name: "Streamlit", icon: "streamlit" },
          { name: "Apache Airflow", icon: "airflow" },
          { name: "Firebase", icon: "firebase" },
          { name: "Google Cloud", icon: "googlecloud" },
          { name: "BM25 search & information retrieval" },
          { name: "Workflow automation" },
        ],
      },
    ],
  },
  softSkills: {
    display: true,
    title: "Soft skills",
    skills: [
      "Stakeholder management",
      "Cross-functional collaboration",
      "User research & active listening",
      "Requirements gathering",
      "Product thinking",
      "Analytical problem-solving",
      "Critical thinking",
      "Clear communication",
      "Data storytelling",
      "Attention to detail",
      "Time management & prioritization",
      "Adaptability",
      "Ownership & initiative",
      "Teaching & mentoring",
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
