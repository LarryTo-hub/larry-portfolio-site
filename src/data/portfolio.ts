export type Project = {
  title: string;
  subtitle: string;
  summary: string;
  impact: string;
  stack: string[];
  href: string;
};

export type ExperienceItem = {
  org: string;
  role: string;
  period: string;
  details: string;
};

export type CredentialItem = {
  title: string;
  issuer: string;
  date: string;
  summary: string;
};

export const profile = {
  name: "Larry To",
  shortName: "Larry",
  initials: "LT",
  title: "Computer Scientist, Data Scientist, and Engineer",
  location: "Austin, Texas",
  email: "larrytoto567@gmail.com",
  linkedin: "https://www.linkedin.com/in/larry-to-0351a5271",
  github: "https://github.com/LarryTo-hub",
  heroHeadline: "Systems engineered for scale, clarity, and trust.",
  heroStatement:
    "I build production-minded products, from AI, predictive modeling, to agentic workflows, with a focus on measurable outcomes, fairness, and high-quality execution.",
  about:
    "I am an AI and data science practitioner with a foundation in computer science, applied research, and real-world delivery. My path spans technical support leadership, knowledge systems, and machine learning development, culminating in high-selectivity programs with Cornell Tech and Google. I am currently pursuing an M.S. in Data Science at UT Austin, focused on robust evaluation, responsible AI, and applied deployment workflows.",
};

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    title: "RecallAlert AI",
    subtitle: "Agentic Safety Platform",
    summary:
      "Selected for the Break Through Tech Agentic AI Spring Studio pilot (50 of 1,000+ fellows), where the team built an autonomous assistant that monitors FDA and USDA recalls, verifies pantry items from photos, and delivers practical guidance in the user\'s preferred language.",
    impact:
      "Applied LangGraph and LangChain reasoning workflows to turn public safety data into immediate user-level action.",
    stack: ["Python", "LangGraph", "LangChain", "Agentic AI"],
    href: "https://github.com/LarryTo-hub/RecallAlert-AI",
  },
  {
    title: "YouTube Viral Video Longevity",
    subtitle: "Google-Partnered ML Program Project",
    summary:
      "Built as part of a Google apprenticeship track in the Break Through Tech AI program, this project analyzed a 1.2M+ video dataset to predict trending longevity using metadata, engagement signals, and textual features.",
    impact:
      "Reached up to 85% holdout accuracy through feature engineering, hyperparameter tuning, fairness checks, and structured evaluation.",
    stack: ["Python", "Pandas", "Scikit-learn", "NLP"],
    href: "https://github.com/LarryTo-hub/Youtube-ML-Project",
  },
  {
    title: "ROS2 Warehouse Robot",
    subtitle: "Autonomous Robotics Exploration",
    summary:
      "A robotics-focused project centered on warehouse navigation and autonomy patterns in ROS2, reflecting practical systems thinking across software and hardware constraints.",
    impact:
      "Demonstrates breadth beyond pure ML into intelligent control workflows and robot-oriented development.",
    stack: ["Python", "ROS2", "Autonomous Systems"],
    href: "https://github.com/LarryTo-hub/ros2-warehouse-robot",
  },
  {
    title: "AI Interactive Practice Lab",
    subtitle: "Applied AI Product Prototyping",
    summary:
      "An interactive lab environment used to rapidly prototype and iterate AI-powered experiences, emphasizing experimentation discipline and implementation speed.",
    impact:
      "Reinforces product-oriented AI development through iterative validation and hands-on experimentation.",
    stack: ["TypeScript", "Interactive AI", "Rapid Prototyping"],
    href: "https://github.com/TalkingJupiter/AI_Interactive_Practice_LAB",
  },
  {
    title: "Fa26 MSDS Weekly Schedule",
    subtitle: "Agentic AI Study Planner",
    summary:
      "A 16-week interactive planner for my UT Austin M.S. in Data Science courses, built by directing an agentic AI (Perplexity Computer) to extract every lecture and deadline from Canvas, verify coverage, and design the site.",
    impact:
      "Turned 5 courses' worth of scattered Canvas content into a single verified, day-by-day study schedule with zero dropped lectures across 114 lectures and 33 deadlines.",
    stack: ["Agentic AI", "JavaScript", "HTML/CSS", "Data Visualization"],
    href: "https://github.com/LarryTo-hub/Fa26-MSDS-Weekly-Schedule",
  },
];

export const experiences: ExperienceItem[] = [
  {
    org: "Google x Break Through Tech AI",
    role: "Google AI Fellow through Break Through Tech",
    period: "Aug 2025 - Dec 2025",
    details:
      "Designed and evaluated predictive models for YouTube video longevity on 1.2M+ records, reaching up to 85% holdout accuracy through supervised learning pipelines, cross-validation, and fairness-aware analysis.",
  },
  {
    org: "Break Through Tech AI at Cornell Tech",
    role: "AI and ML Fellow",
    period: "Apr 2025 - Apr 2026",
    details:
      "Selected as one of 1,000 fellows, awarded a $2,000 scholarship, and contributed to project delivery across both the ML track and selective agentic AI studio.",
  },
  {
    org: "Advantech Japan",
    role: "Artificial Intelligence Engineer Intern",
    period: "May 2025 - Jul 2025",
    details:
      "Contributed to applied AI initiatives in an on-site international environment, strengthening practical engineering execution and collaboration.",
  },
  {
    org: "Freelance",
    role: "Full-Stack Web Developer",
    period: "Feb 2025 - May 2025",
    details:
      "Designed and deployed full-stack solutions with secure authentication, API integrations, and cloud deployment workflows for business and creator clients.",
  },
  {
    org: "Texas Tech University",
    role: "Quality Assurance Specialist (QTKM)",
    period: "Jan 2026 - Present",
    details:
      "Trains and coaches teams on IT policies, audits support quality across calls and records, and drives service consistency through data-informed procedural improvements.",
  },
  {
    org: "Texas Tech University",
    role: "Knowledge Analyst (QTKM), IT Help Central",
    period: "Nov 2024 - Jan 2026",
    details:
      "Owned knowledge management standards for IT documentation, improving article clarity, consistency, and long-term maintainability across support workflows.",
  },
  {
    org: "Texas Tech University",
    role: "Technician, Student Analyst, and Supervisor, IT Help Central",
    period: "Feb 2024 - Present",
    details:
      "Progressed from front-line support and incident triage into team supervision, coaching student assistants, and coordinating operations while maintaining policy-aligned service quality.",
  },
];

export const skills = [
  "Machine Learning",
  "Agentic AI",
  "Supervised Learning",
  "Fairness Assessment",
  "Model Evaluation",
  "Python",
  "Scikit-learn",
  "Pandas",
  "LangGraph",
  "LangChain",
  "Data Science",
  "Feature Engineering",
  "Responsible AI",
  "Technical Support Leadership",
  "Knowledge Management",
  "Full-Stack Development",
  "Technical Documentation",
  "Git and GitHub",
];

export const achievements = [
  "Selected as 1 of 1,000 fellows out of thousands of applicants for Break Through Tech AI",
  "Chosen as 1 of 50 for the Agentic AI Spring Studio pilot",
  "Awarded a $2,000 scholarship for the fellowship program",
  "Achieved up to 85% model accuracy in holdout validation on 1.2M+ YouTube videos",
  "Achieved 82% accuracy in fellowship ML project delivery",
  "Machine Learning Foundations Certificate (Cornell University pathway)",
];

export const credentials: CredentialItem[] = [
  {
    title: "Machine Learning Foundations Certificate",
    issuer: "Cornell University (eCornell) via Break Through Tech",
    date: "July 29, 2025",
    summary:
      "Formal completion of the Machine Learning Foundations program with applied emphasis on practical model development and evaluation.",
  },
  {
    title: "Bachelor of Science in Computer Science",
    issuer: "Texas Tech University, Edward E. Whitacre Jr. College of Engineering",
    date: "May 16, 2026",
    summary:
      "Undergraduate degree establishing core strength in computational thinking, software engineering, and technical rigor.",
  },
];

export const trustSignals = [
  "M.S. in Data Science at UT Austin",
  "B.S. in Computer Science from Texas Tech University",
  "Google apprenticeship placement through Break Through Tech AI",
  "Portfolio spanning applied ML, agentic AI, and production-minded delivery",
];
