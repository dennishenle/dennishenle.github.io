type SocialConfig = {
  email?: string;
  linkedin?: string;
  twitter?: string;
  github?: string;
};

export const siteConfig = {
  name: "Dennis Henle",
  title: "Mobile and AI Developer",
  description: "Portfolio website of Dennis Henle",
  accentColor: "#0AFC7D",
  darkMode: true,
  social: {
    email: "henledennis@gmail.com",
    github: "https://github.com/dennishenle",
  } satisfies SocialConfig as SocialConfig,
  aboutMe:
    "I'm a Flutter developer based in Ravensburg, Germany, passionate about crafting polished cross-platform apps. Beyond mobile development, I enjoy exploring AI tools and workflows, and I'm always tinkering with side projects in TypeScript, Swift, or Python. When I'm not coding, you'll find me mountain biking through the Allgäu, climbing, hiking the Alps, or gaming.",
  skills: ["Flutter", "Swift", "Javascript", "React", "Node.js", "Python", "Docker"],
  projects: [
    {
      name: "Fullstack GPT",
      description: "A ~176M decoder-only GPT built from scratch in pure PyTorch: data pipeline, pretraining, SFT, eval, Hugging Face deploy, and GGUF/Ollama export.",
      link: "https://github.com/dennishenle/fullstack-gpt",
      skills: ["Python", "PyTorch", "Hugging Face"],
    },
    {
      name: "Zeitlupius Time Tracker",
      description: "Terminal-based time tracker with a TUI and CLI, written in Rust.",
      link: "https://github.com/dennishenle/zeitlupius",
      skills: ["Rust", "Ratatui"],
    },
    // {
    //   name: "Wedding Website",
    //   description: "The website for our wedding. It's a simple single page website with a few informations and images.",
    //   link: "https://github.com/dennishenle/wir-heiraten",
    //   skills: ["Astro", "Tailwind CSS", "TypeScript"],
    // },
    {
      name: "Sveedpass Password Manager iOS App",
      description: "Sveedpass is a password manager for iOS. It allows you to store your passwords securely and access them from your iPhone or iPad.",
      link: "https://github.com/dennishenle/sveedPass-PasswordManager",
      skills: ["Swift", "SwiftUI", "SwiftData", "SwiftPackageManager"],
    },
    {
      name: "Sveedpass Next.js Website",
      description: "The website for Sveedpass. To get an overall idea of the app and its features.",
      link: "https://github.com/dennishenle/sveedpass-website",
      skills: ["Next.js", "Tailwind CSS", "TypeScript"],
    }
  ],
  experience: [
    {
      company: "sevdesk GmbH, Offenburg",
      title: "Mobile Engineer",
      dateRange: "Aug 2022 - Present",
      bullets: [
        "Mobile App Development (Flutter, Swift, SwiftUI)",
      ],
    },
    {
      company: "Bertrandt Ingenieurbüro GmbH, München",
      title: "Software Engineer",
      dateRange: "Aug 2021 - Aug 2022",
      bullets: [
        "In Car App Development for BMW/Mini Platforms",
      ],
    },
    {
      company: "Blackpin GmbH, Aalen",
      title: "Working Student",
      dateRange: "Nov 2019 - Jun 2021",
      bullets: [
        "Mobile App Development (Flutter, Swift, SwiftUI)"
      ],
    },
    {
      company: "PeakConcepts GmbH, Aalen",
      title: "Intern",
      dateRange: "Mar 2019 - Jul 2019",
      bullets: [
        "Mobile App Development (React Native)",
      ],
    },
  ],
  education: [
    {
      school: "Hochschule Aalen",
      degree: "Bachelor of Science in Software Engineering",
      dateRange: "2017 - 2021",
      achievements: [
        "BA Thesis: Machine Learning - Hit Detection in Sports Shooting",
        "Chairman of the Student Initiative FEIN e.V. Aalen (2018 - 2019)",
      ],
    },
    {
      school: "Technische Schule Heidenheim",
      degree: "University Entrance Qualification (Fachhochschulreife)",
      dateRange: "2010 - 2012",
      achievements: [],
    },
  ],
};
