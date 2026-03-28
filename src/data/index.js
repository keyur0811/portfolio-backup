// ─────────────────────────────────────────────────────────────
//  data/index.js  —  SINGLE SOURCE OF TRUTH
//  Edit this file to update ANY content on the portfolio.
//  All sections are arrays/objects — add, remove, or reorder freely.
// ─────────────────────────────────────────────────────────────

// ── Personal info ─────────────────────────────────────────────
export const profile = {
  name: "Keyur Ambekar",
  role: "IT Support & Cloud Computing Professional",
  tagline: "Building reliable systems. Solving real problems.",
  location: "Toronto, Ontario",
  email: "keyurambekar@gmail.com",
  linkedin: "https://linkedin.com/in/keyurambekar",
  github: "https://github.com/keyur0811",
  resumeUrl: "/resume.pdf",   // place your PDF in /public/resume.pdf
  openToWork: true,            // set false to hide the "Open to work" badge
  summary:
    "Entry-level IT Support professional with a background in Computer Engineering and hands-on experience building a home lab using virtualization and networking technologies. Skilled in troubleshooting operating systems, configuring virtual machines, and supporting end-user technical issues.",
};

// ── About stats (shown as highlight cards) ────────────────────
export const aboutStats = [
  { value: "3+",  sub: "Web & IT",      label: "Years Experience" },
  { value: "AWS", sub: "+ Azure + GCP", label: "Cloud Platforms" },
  { value: "Live", sub: "Proxmox VE",   label: "Home Lab" },
  { value: "Apr", sub: "2026",          label: "CompTIA A+" },
];

// ── About paragraphs (edit or add more) ───────────────────────
export const aboutParagraphs = [
  "I'm a Computer Engineering graduate with a passion for building reliable infrastructure and solving real technical problems. Based in Toronto, I recently completed a Cloud Computing graduate certificate at Loyalist College and have been hands-on with AWS, Azure, and Google Cloud.",
  "When I'm not studying for CompTIA A+, I'm running my own home lab — a Proxmox server hosting multiple virtual machines, letting me practise real-world networking, OS administration, and system configuration in a live environment.",
  "I previously worked as a web designer, which gave me a solid foundation in client communication, technical problem-solving, and delivering under pressure — skills that translate directly into IT support.",
];

// ── Skills ────────────────────────────────────────────────────
// Add/remove categories or individual skills freely.
export const skills = {
  "Operating Systems": ["Windows 10 / Server", "Linux (Debian)", "Proxmox VE", "macOS basics"],
  "Cloud Platforms":   ["AWS (EC2, S3, IAM, VPC)", "Azure (AD, Storage)", "Google Cloud basics"],
  "Networking":        ["TCP/IP", "DNS", "DHCP", "Router config", "LAN / Wi-Fi", "Remote access"],
  "Virtualization":    ["Proxmox VE", "VM deployment", "ISO install", "Resource allocation"],
  "Tools & Remote":    ["RDP", "SSH", "Git / GitHub", "VS Code", "ServiceNow", "Jira", "Zendesk"],
  "Hardware":          ["PC components", "BIOS / UEFI", "SSD / HDD", "Peripherals", "Printer support"],
};

// ── Projects ──────────────────────────────────────────────────
// Set `featured: true` to visually highlight a project.
// Add `liveUrl` if the project has a live demo.
export const projects = [
  {
    title: "Home Lab Server & Virtualization Environment",
    date: "03/2026 – Present",
    category: "Self-Hosted IT Lab",
    featured: true,
    description:
      "Built a production-grade home lab server on a Lenovo laptop running Proxmox VE (Type-1 hypervisor). Deployed and managed multiple VMs including Windows Server and Linux environments with full networking and remote access.",
    highlights: [
      "Configured TCP/IP, DNS, and gateway settings for inter-VM communication",
      "Set up Wake-on-LAN (WOL) for remote power management",
      "Installed operating systems via bootable ISOs with virtualization storage config",
      "Modified Linux power management to keep server running lid-closed",
      "Practised VM resource allocation (CPU, RAM, storage) and system monitoring",
      "Remote management via Proxmox web interface",
    ],
    tags: ["Proxmox", "Linux", "Windows Server", "Networking", "Virtualization"],
    github: "https://github.com/keyur0811/technical-support-lab-notes",
    liveUrl: "",
  },
  // ── Add more projects here ─────────────────────────────────
  // {
  //   title: "osTicket Help Desk Simulation",
  //   date: "05/2026",
  //   category: "Help Desk",
  //   featured: false,
  //   description: "Set up osTicket on a Windows Server VM and simulated 10+ real help desk tickets...",
  //   highlights: ["Created SLA policies and ticket queues", "..."],
  //   tags: ["osTicket", "Windows Server", "ITIL"],
  //   github: "",
  //   liveUrl: "",
  // },
];

// ── Lab Notes / Writeups ──────────────────────────────────────
// Each entry links to a GitHub README, blog post, or external URL.
// Shows employers your documentation and communication skills.
export const labNotes = [
  {
    title: "Setting Up Proxmox VE on a Lenovo Laptop",
    summary: "Step-by-step walkthrough of converting a Lenovo laptop into a Type-1 hypervisor — partitioning, ISO boot, initial network config, and lid-closed power tweaks.",
    tags: ["Proxmox", "Linux", "Virtualization"],
    url: "https://github.com/keyur0811/technical-support-lab-notes",
    date: "Mar 2026",
  },
  {
    title: "Configuring Inter-VM Networking in Proxmox",
    summary: "How to set up a virtual network bridge so VMs can communicate with each other and the internet — covering DNS, DHCP, and gateway configuration.",
    tags: ["Networking", "TCP/IP", "DNS", "DHCP"],
    url: "https://github.com/keyur0811/technical-support-lab-notes",
    date: "Mar 2026",
  },
  {
    title: "Wake-on-LAN: Remote Power Management",
    summary: "Enabling WOL on a home lab server — BIOS settings, network adapter config, and testing remote wake from another device on the LAN.",
    tags: ["Networking", "Hardware", "Windows"],
    url: "https://github.com/keyur0811/technical-support-lab-notes",
    date: "Apr 2026",
  },
  // Add more as you write them:
  // { title: "...", summary: "...", tags: [], url: "", date: "" },
];

// ── Certification Roadmap ─────────────────────────────────────
// status: "completed" | "in-progress" | "planned"
export const certRoadmap = [
  // {
  //   name: "Cloud Computing",
  //   issuer: "Loyalist College",
  //   status: "completed",
  //   date: "Apr 2025",
  //   badge: "🎓",
  //   description: "Ontario College Graduate Certificate — AWS, Azure, GCP, and networking fundamentals.",
  // },
  {
    name: "CompTIA A+",
    issuer: "CompTIA",
    status: "in-progress",
    date: "Apr 2026",
    badge: "🔧",
    description: "Core hardware, OS, networking, security, and troubleshooting for IT support roles.",
  },
  {
    name: "CompTIA Network+",
    issuer: "CompTIA",
    status: "planned",
    date: "Q3 2026",
    badge: "🌐",
    description: "Network architecture, protocols, troubleshooting — direct extension of home lab work.",
  },
  // {
  //   name: "CompTIA Security+",
  //   issuer: "CompTIA",
  //   status: "planned",
  //   date: "Q4 2026",
  //   badge: "🔒",
  //   description: "Appears in 70% of entry-level IT job postings. DoD 8140 approved.",
  // },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "planned",
    date: "2027",
    badge: "☁️",
    description: "Validates cloud fundamentals and complements the Loyalist Cloud Computing certificate.",
  },
];

// ── Soft / Transferable Skills ────────────────────────────────
export const softSkills = [
  { icon: "🗣️", title: "Customer Communication", desc: "3+ years resolving technical issues face-to-face and remotely in high-traffic environments." },
  { icon: "🔍", title: "Troubleshooting Mindset", desc: "Systematic approach — isolate, diagnose, fix, document. Applied daily in home lab and work." },
  { icon: "📝", title: "Documentation",           desc: "Maintain detailed lab notes and GitHub READMEs covering every configuration and incident." },
  { icon: "⚡", title: "Fast Learner",            desc: "Completed Cloud Computing graduate cert while working part-time; self-studying A+ in parallel." },
  { icon: "🤝", title: "Team Collaboration",      desc: "Worked cross-functionally with developers and clients across multiple web projects." },
  { icon: "🕐", title: "Time Management",         desc: "Managed concurrent client projects under strict deadlines at two design agencies." },
];

// ── Work Experience ───────────────────────────────────────────
export const experience = [
  {
    company: "Cineplex Cinemas Varsity and VIP",
    role: "Cast Member",
    type: "Part-time",
    period: "11/2023 – Present",
    bullets: [
      "Provided customer-facing technical support and troubleshooting in a high-volume environment",
      "Troubleshot guest issues with POS systems and ticketing workflows",
      "Communicated clearly with customers to understand issues and deliver solutions",
      "Maintained operational efficiency during high-traffic periods",
    ],
  },
  {
    company: "I Vision Infotech Pvt Ltd",
    role: "Web Designer",
    type: "Full-time",
    period: "06/2021 – 07/2023",
    bullets: [
      "Designed responsive web interfaces using HTML, CSS, and JavaScript",
      "Troubleshot client-reported website issues related to performance and layout",
      "Collaborated with developers to resolve UI issues and improve usability",
      "Optimised code and assets to improve website load performance",
    ],
  },
  {
    company: "Bvalvue Technologies Pvt Ltd",
    role: "Web Designer",
    type: "Full-time",
    period: "07/2020 – 05/2021",
    bullets: [
      "Designed user-focused web layouts improving accessibility and UX",
      "Performed usability testing and implemented improvements based on feedback",
      "Managed multiple client projects under tight deadlines",
    ],
  },
];

// ── Education ─────────────────────────────────────────────────
export const education = [
  {
    degree: "Ontario College Graduate Certificate in Cloud Computing",
    school: "Loyalist College",
    location: "Toronto, Ontario, Canada",
    period: "09/2023 – 04/2025",
  },
  {
    degree: "Bachelor of Technology in Computer Engineering",
    school: "Ganpat University (U.V. Patel College of Engineering)",
    location: "Mehsana, Gujarat, India",
    period: "07/2016 – 05/2020",
  },
];

// ── Certifications (detail cards in Experience section) ───────
export const certifications = [
  {
    name: "CompTIA A+ (220-1101 / 220-1102)",
    issuer: "CompTIA",
    status: "In Progress",
    expected: "April 2026",
  },
  // Add completed certs here as you earn them:
  // { name: "CompTIA Network+", issuer: "CompTIA", status: "Completed", expected: "Sep 2026" },
];

// ── Nav links ─────────────────────────────────────────────────
// Reorder, add, or remove nav items — id must match the section's HTML id.
export const navLinks = [
  { label: "About",      id: "about" },
  { label: "Skills",     id: "skills" },
  { label: "Projects",   id: "projects" },
  { label: "Lab Notes",  id: "lab-notes" },
  { label: "Experience", id: "experience" },
  { label: "Contact",    id: "contact" },
];
