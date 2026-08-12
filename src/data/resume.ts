import type { ResumeData } from "../resume-schema";

export const resume: ResumeData = {
  name: "Monika Hoex",

  role: "Design Engineer",

  contact: {
    site: "monika.dev",
    email: "monika@monika.dev",
    phone: "(925) 759-2817",
    linkedin: "in/monikahoex",
    linkedinUrl: "https://www.linkedin.com/in/monikahoex",
    location: "Tacoma, WA",
  },

  summary: `Web designer and developer fluent in visual design and front-end development. Systems-based thinking for efficiency and maintainability. Initiated a GEO/AEO pilot program at AdRoll that delivered a +24.1% organic search lift, and delivered web work for brands including OLIPOP, Salesforce, Microsoft, UFC, and Linkin Park.`,

  highlights: [
    `Designed and built the modular component system behind AdRoll's 3.0 rebrand, and initiated a GEO/AEO pilot program that delivered a +24.1% organic search lift across selected topical content during GTM marketing motions.`,
    `Conceived and owned site-wide search at AdRoll, curating the default search experience to capture 95% of empty-state clicks on six high-intent pages.`,
    `Diagnosed a newsroom content gap costing 1,500+ search impressions at sub-1% CTR, then built a self-service publishing framework for non-technical stakeholders that drove 3,100+ post-launch views.`,
  ],

  experience: [
    {
      company: "AdRoll",
      roles: [
        {
          title: "Principal Web Designer & Developer",
          start: { year: 2023, month: 9 },
          end: { year: 2026, month: 6 },
          bullets: [
            `Designed and built the modular component system behind AdRoll's 3.0 rebrand.`,
            `Initiated a GEO/AEO pilot program at AdRoll that delivered a +24.1% organic search lift across selected topical content during GTM marketing motions.`,
            `Conceived and owned site-wide search, including cross-team analytics reporting; curated the default search experience to capture 95% of empty-state clicks on six high-intent pages.`,
            `Diagnosed and closed a newsroom content gap (1,500+ search impressions at sub-1% CTR per GSC) by syndicating existing content into search and building a self-service publishing framework for non-technical stakeholders, driving 3,100+ post-launch views.`,
          ],
        },
        {
          title: "Senior Web Designer & Developer",
          start: { year: 2020, month: 3 },
          end: { year: 2023, month: 9 },
          bullets: [
            `Designed, developed, and maintained AdRoll's marketing website and design systems across multiple platforms and code bases.`,
            `Delivered go-to-market launch pages, built dashboards and reporting tools for the team, and managed agency support.`,
          ],
        },
      ],
    },
    {
      company: "Self-Employed",
      roles: [
        {
          title: "Front-end Developer",
          start: { year: 2016, month: 10 },
          end: { year: 2020, month: 3 },
          bullets: [
            `Built responsive, accessible websites for clients on commercial CMS platforms and static site generators.`,
            `Ran technical SEO audits and implemented fixes to improve organic visibility.`,
            `Designed and developed HTML email templates and campaigns.`,
            `Served as the technical liaison between clients and third-party platforms and vendors.`,
          ],
        },
      ],
    },
    {
      company: "Sparkart Group, Inc.",
      roles: [
        {
          title: "Interaction Designer",
          start: { year: 2004, month: 10 },
          end: { year: 2016, month: 2 },
          bullets: [
            `Created visual designs, wireframes, prototypes, and front-end markup across industry-standard CMS platforms for enterprise clients including America's Cup, Microsoft, and UFC.`,
            `Built and maintained documentation, pattern libraries, and asset libraries used across the design and development team.`,
            `Partnered with account managers on client technical expectations and project budgets.`,
          ],
        },
      ],
    },
  ],

  skills: {
    heading: "Skills",
    groups: [
      {
        heading: "Search & Structured Data",
        items: [
          "GEO/AEO",
          "structured data",
          "Schema.org",
          "entity disambiguation",
          "technical SEO",
        ],
      },
      {
        heading: "Front-End Development",
        items: [
          "semantic HTML",
          "responsive web development",
          "CSS Grid and Flexbox",
          "Sass",
          "JavaScript",
          "Git and version control",
          "web performance",
          "web accessibility (WCAG)",
          "design systems",
        ],
      },
      {
        heading: "Collaboration & Communication",
        items: [
          "cross-functional collaboration",
          "facilitation and stakeholder alignment",
          "technical communication",
          "documentation and enablement",
          "prioritization",
          "discovery and problem definition",
        ],
      },
    ],
  },

  education: {
    degree: "Bachelor of Arts (BA)",
    focus: "Digital Graphic Design",
    school: "SAE Expression College",
  },
};
