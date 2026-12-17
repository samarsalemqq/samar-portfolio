// All interface copy. Project text lives in projects.ts.

export type Theme = "dark" | "light";

const en = {
  name: "Samar Alqahtani",
  title: "Software Engineer",
  metaDescription:
    "Portfolio of Samar Alqahtani, a Saudi software engineer building iOS apps, React Native experiences, and UI/UX-driven products.",
  nav: {
    home: "Home",
    projects: "Projects",
    experience: "Experience",
    about: "About",
    skills: "Skills",
    contact: "Contact",
  },
  a11y: {
    backToTop: "Back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    github: "GitHub profile",
    linkedin: "LinkedIn profile",
    email: "Send an email",
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
    projectGithub: "GitHub repository",
    projectLive: "App Store",
  },
  hero: {
    who: "Samar Alqahtani, Software Engineer",
    headline: "I design and build mobile apps",
    lead: "Native iOS with SwiftUI, and cross-platform with React Native.",
    viewProjects: "View my projects",
    downloadCv: "Download CV",
    pauseScreens: "Stop the screens",
    playScreens: "Play the screens",
  },
  projects: {
    title: "Selected projects",
    description:
      "Mobile applications and digital products I've built through professional work and personal projects.",
    viewProject: "View project",
    viewCaseStudy: "View case study",
  },
  projectStatus: {
    "Featured Project": "Featured project",
    "Published on App Store": "Published on App Store",
    "Graduation Project": "Graduation project",
  } as Record<string, string>,
  projectPage: {
    back: "Back to projects",
    viewCode: "View code",
    overview: "Overview",
    myRole: "My role and responsibilities",
    keyFeatures: "Key features",
    challenges: "Technical challenges",
    learnings: "What I gained from the experience",
    screenshots: "Screenshots",
    screenshotAlt: "screenshot",
    notFound: "Project not found",
  },
  awards: {
    title: "Awards",
    items: [
      {
        title: "Silver medal at SAIF",
        event: "SAIF, the global security and innovation exhibition and competition",
        year: "2026",
        description:
          "Team Suhail won second place.",
        project: "suhail",
        image: "/images/awards/saif-silver-medal.jpg",
        imageAlt: "The SAIF silver medal in its case, in front of the Suhail poster",
      },
    ],
  },
  experience: {
    title: "Where I've worked",
    items: [
      {
        company: "King Salman Global Academy for Arabic Language",
        current: true,
        roles: [
          {
            role: "Mobile Application Developer",
            period: "Jun 2026 – Present",
            description:
              "I design and develop mobile apps and improve existing ones by shipping new features, refining interfaces and user experience, and building organized, scalable components with React Native, Expo, and TypeScript. I integrate apps with APIs and third-party services, test features and fix bugs, and manage releases and prepare them for publishing through TestFlight and the App Store, in collaboration with the design, development, and backend teams.",
            tech: ["React Native", "Expo", "TypeScript", "REST APIs", "SDK Integration", "Git", "TestFlight", "App Store"],
          },
          {
            role: "Mobile Application Developer Trainee (Tamheer)",
            period: "Nov 2025 – May 2026",
            description:
              "Contributed to designing and developing several mobile apps, including redesigning and improving their interfaces and user experience, and building organized, scalable code structures that make apps easier to maintain and extend. Also developed interactive features, integrated apps with REST APIs and Firebase services, and tested API requests and responses with Postman, through to preparing and releasing the apps.",
            tech: ["React Native", "TypeScript", "Swift", "REST APIs", "Firebase", "Postman", "Figma"],
          },
        ],
      },
      {
        company: "Saudi Electricity Company",
        current: false,
        roles: [
          {
            role: "IT Intern",
            period: "Mar 2025 – May 2025",
            description:
              "Completed a rotational co-op internship across several technical departments, including computer networks, cybersecurity, the data center, and web development. Gained hands-on experience monitoring networks, detecting faults, and reporting them through ticketing systems, along with learning about IT infrastructure, servers, and smart metering systems, and how technical work and operations run across departments.",
            tech: ["Networking", "Cybersecurity", "Data Center", "Web Development", "Network Monitoring", "Ticketing Systems", "IT Infrastructure"],
          },
        ],
      },
    ],
  },
  about: {
    title: "A little about me",
    body: "I'm an Information Technology graduate and Software Engineer passionate about building thoughtful digital products that solve real-world problems. My experience spans mobile application development, UI/UX design, and API integration, with hands-on experience building both native iOS and cross-platform applications. I enjoy continuously learning new technologies, exploring cloud computing and AI, and creating software that is reliable, intuitive, and built with users in mind.",
  },
  skills: {
    title: "Tools & technologies",
    description: "What I reach for when designing and building products.",
    pauseMotion: "Stop the movement",
    playMotion: "Start the movement",
    groups: {
      mobile: "Mobile development",
      frontend: "Frontend",
      backend: "Backend & databases",
      cloud: "Cloud (AWS)",
      design: "UI/UX",
      tools: "Tools",
    },
  },
  contact: {
    title: "Every app started with a message",
    body: "Hiring for your team, or have an app to build? I can carry it from the first design to release.",
    message: "Hi Samar, I have an idea…",
    email: "Send it",
  },
  notFound: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or may have moved.",
    home: "Back to home",
  },
};

export type Dictionary = typeof en;

export const dictionary: Dictionary = en;
