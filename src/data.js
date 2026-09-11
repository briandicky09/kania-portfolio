import absensikuLoginImg from "./assets/images/absensiku-login.png";
import absensikuDashboardImg from "./assets/images/absensiku-dashboard.webp";

export const siteConfig = {
  name: "Kanianata Fahlevy Nainggolan",
  title: "Kanianata Fahlevy Nainggolan — Fullstack Web Developer | Informatics Undergraduate",
  description: "Fifth-semester Informatics undergraduate at UPN \"Veteran\" Jawa Timur specializing in Fullstack Web Development (PHP, Laravel, MySQL, MVC, CRUD) with an expanding focus in Data Science and Generative AI.",
  url: "https://kanianata.dev",
  email: "kanianata24@gmail.com",
  location: "Surabaya, East Java, Indonesia",
  social: {
    github: "https://github.com/Kanianata",
  },
};

export const projects = [
  {
    slug: "absensiku",
    name: "AbsensiKu — Sistem Absensi Kegiatan",
    shortName: "AbsensiKu",
    tagline: "Structured Digital Activity Attendance System",
    description: "A web-based activity attendance management system engineered to replace inefficient manual attendance logging with a role-based, authenticated digital platform. Features secure session authentication, PDO prepared statements, and relational integrity.",
    type: "Group Project (3 Members) · Web Application",
    year: "2025",
    tools: ["PHP", "MySQL", "Bootstrap 5", "PDO", "HTML5", "CSS3", "JavaScript"],
    image: absensikuLoginImg,
    secondaryImage: absensikuDashboardImg,
    link: "https://github.com/Kanianata/Sistem-Absensi-Kegiatan.git",
    liveUrl: null,
    githubUrl: "https://github.com/Kanianata/Sistem-Absensi-Kegiatan.git",
    featured: true,
    status: "Completed Repository",
    role: "Attendance Management & Recap Module Contributor",
    team: "3-Member Engineering Team",
    platform: "Web Application (PHP / MySQL)",
    tldr: {
      what: "A relational web-based attendance platform providing role-based tracking, duplicate entry validation, and centralized administrative recap.",
      who: "Organizations, campus committees, and event coordinators managing multi-session attendee logs.",
      challenge: "Eliminating duplicate submissions and manual tally errors while ensuring reliable relational cascade deletions across users and activities.",
      outcome: "Delivered a clean, secure attendance management module with granular filtering, summary metrics, and robust PDO prepared queries.",
      whyItMatters: "Demonstrates practical fullstack engineering: database normalization, role-based security, and end-to-end CRUD implementation."
    },
    problem: {
      intro: "Manual paper and loose spreadsheet tracking lead to lost records, duplicate entries, and burdensome post-event reconciliation.",
      points: [
        "High risk of fraudulent or duplicate attendance submissions",
        "Inefficient manual aggregation across multi-day organizational activities",
        "Lack of role-differentiated access between attendees and administrators",
        "Susceptibility to data corruption without relational constraints"
      ],
      coreInsight: "A reliable attendance system requires strict server-side validation, relational data integrity (ON DELETE CASCADE), and instant administrative filtering."
    },
    nonGoals: [
      "Replacing campus-wide enterprise ERP infrastructure",
      "Implementing biometrics or GPS geo-fencing hardware",
      "Third-party commercial payment integration"
    ],
    systemOverview: {
      intro: "AbsensiKu is organized around clean MVC separation and role-based permissions:",
      steps: [
        { title: "Authentication & Role Partitioning", description: "Secure bcrypt password hashing and session management routing Admin and User roles to their respective dashboards." },
        { title: "Activity Validation", description: "Dynamic verification ensuring submissions only occur during active, eligible activity windows." },
        { title: "Duplicate Prevention Engine", description: "Server-side queries verifying unique composite keys (user_id + activity_id) before committing attendance." },
        { title: "User History & Statistics", description: "Personal attendance ledger displaying real-time participation status and historical records." },
        { title: "Admin Management & Filtered Recap", description: "Comprehensive reporting module enabling sorting and filtering by date, participant, and activity with cascading deletion." }
      ],
      note: "Architecture emphasizes defensive programming with 100% PDO prepared statements preventing SQL injection."
    },
    technicalDecisions: [
      {
        title: "PDO Prepared Statements & Input Sanitization",
        points: [
          "Parameterized all database transactions to eliminate SQL injection vectors completely",
          "Structured clean database wrapper abstractions for reusability across modules",
          "Implemented strict server-side data sanitization before processing user payloads"
        ],
        outcome: "Guaranteed database security and stable execution under concurrent student submissions"
      },
      {
        title: "Relational Schema Integrity & Cascades",
        points: [
          "Designed foreign key relationships linking users, activities, and attendance ledgers",
          "Enforced ON DELETE CASCADE to automatically purge orphaned attendance logs upon activity cleanup",
          "Indexed foreign keys to maintain snappy query execution during administrative recap generation"
        ],
        outcome: "Prevented data inconsistencies and eliminated manual orphan record cleanup"
      },
      {
        title: "Attendance Recap & Multi-Parameter Filtering",
        points: [
          "Engineered dynamic SQL query builder for administrative search by date range, activity, and user",
          "Aggregated summary participation counts into clean analytical table views",
          "Integrated deletion confirmation modals for administrative governance"
        ],
        outcome: "Reduced attendance reporting and verification time from hours to seconds"
      }
    ],
    features: [
      { title: "Role-Based Access", description: "Distinct access controls separating administrative management from user self-service attendance." },
      { title: "Bcrypt & Session Security", description: "Industry-standard cryptographic hashing and secure session persistence." },
      { title: "Duplicate Attendance Checks", description: "Server-side constraints preventing multiple submissions for the same event session." },
      { title: "Granular History Filtering", description: "Sortable and searchable attendance history logs for both participants and admins." },
      { title: "Cascading Deletion", description: "Automated relational cleanup via MySQL constraints." }
    ]
  }
];

export const skills = {
  frontend: [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "Bootstrap 5",
    "Tailwind CSS"
  ],
  backend: [
    "PHP",
    "Laravel",
    "Native PHP",
    "MVC Architecture",
    "CRUD Operations",
    "Frontend-Backend Integration"
  ],
  database: [
    "MySQL",
    "Relational Database Design",
    "PDO & Prepared Statements"
  ],
  aiData: [
    "Data Science (Expanding)",
    "Natural Language Processing",
    "Large Language Models (LLMs)",
    "Generative AI"
  ],
  tools: [
    "Git & GitHub",
    "VS Code",
    "XAMPP",
    "Figma",
    "Draw.io",
    "localStorage / sessionStorage"
  ]
};

export const experience = [
  {
    role: "Economy Creative Staff",
    organization: "HIMATIFA",
    institution: "UPN \"Veteran\" Jawa Timur",
    company: "HIMATIFA",
    period: "Apr 2025 – Apr 2026",
    highlight: "Managed IDR 25M+ income & reached 300+ audience",
    description: "Promoted creative economy products and initiatives to 300+ prospective customers and audiences, supporting sales and organizational outreach. Managed daily financial records, supervised IDR 25,000,000+ in cumulative revenue, coordinated operational sales schedules, and monitored financial activities.",
    skills: ["Financial Monitoring", "Fundraising Operations", "Sales Coordination", "Budget Management"],
    metrics: [
      { value: "300+", label: "Prospects & Audience" },
      { value: "IDR 25M+", label: "Cumulative Income" }
    ]
  },
  {
    role: "Vice Chairperson",
    organization: "OK HIJAK 2025",
    institution: "HIMATIFA",
    company: "OK HIJAK 2025",
    period: "May 2025 – Dec 2025",
    highlight: "Coordinated 10+ external procurement vendors",
    description: "Supported the Chairperson in directing comprehensive event operations and execution. Coordinated with 10+ external vendors for procurement, production, and technical requirements. Facilitated cross-division discussions, resolved operational bottlenecks, and managed merchandise planning, sales, and distribution.",
    skills: ["Cross-division Leadership", "Vendor Coordination", "Procurement", "Merchandise Logistics"],
    metrics: [
      { value: "10+", label: "Vendors Coordinated" }
    ]
  },
  {
    role: "Event Manager & Master of Ceremony",
    organization: "MOSAIK 2026",
    institution: "BEM Fakultas Ilmu Komputer",
    company: "MOSAIK 2026",
    period: "Aug 2026",
    highlight: "Directed 50+ committee members for 800+ new students",
    description: "Coordinated 50+ committee members to ensure seamless event execution and inter-division alignment. Formulated and managed the master event rundown for the faculty orientation program attended by 800+ new students, supervising live stage flow and strict adherence to schedule.",
    skills: ["Event Operations", "Rundown Management", "Public Speaking", "Large-scale Coordination"],
    metrics: [
      { value: "50+", label: "Committee Members" },
      { value: "800+", label: "New Students Oriented" }
    ]
  }
];

export const education = {
  degree: "Bachelor's Degree in Informatics",
  institution: "UPN \"Veteran\" Jawa Timur",
  location: "Surabaya, East Java, Indonesia",
  period: "Aug 2024 – Present",
  status: "Fifth-Semester Undergraduate",
  gpa: "3.67 / 4.00",
  coursework: [
    "Object-Oriented Programming",
    "Database Systems",
    "Web Development",
    "Information Systems"
  ],
  summary: "Balancing rigorous coursework in relational database systems and software engineering with hands-on web application development and leadership stewardship across student organizations."
};
