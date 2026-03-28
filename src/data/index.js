// ─────────────────────────────────────────────────────────────
//  data/index.js  —  SINGLE SOURCE OF TRUTH
//  Edit this file to update ANY content on the portfolio.
// ─────────────────────────────────────────────────────────────

// ── Personal info ─────────────────────────────────────────────
export const profile = {
  name: "Keyur Ambekar",

  // Checklist #1 — target roles clearly stated
  targetRoles: ["IT Support", "Help Desk", "Junior Systems Administrator"],

  // Checklist #1 — strong 2-line value statement
  valueStatement: "Hands-on experience with Windows Server, Active Directory, DNS, DHCP, and virtualisation through a self-built home lab. Actively preparing for CompTIA A+.",

  role: "IT Support & Cloud Computing Professional",
  location: "Toronto, Ontario",
  email: "keyurambekar@gmail.com",
  linkedin: "https://linkedin.com/in/keyurambekar",
  github: "https://github.com/keyur0811",

  // Checklist #8 — clean filename for resume
  resumeUrl: "/Keyur_Ambekar_IT_Support_Resume.pdf",

  openToWork: true,

  // SEO / meta (#14)
  metaDescription: "Keyur Ambekar — IT Support & Help Desk professional based in Toronto. CompTIA A+ candidate with hands-on home lab experience in Windows Server, Active Directory, DNS, and virtualisation.",
  pageTitle: "Keyur Ambekar | IT Support Portfolio — Toronto",
};

// ── Proof / credibility bullets (#2) ──────────────────────────
// Shown directly under the hero — the first thing recruiters scan.
export const proofPoints = [
  { icon: "🖥️", text: "Built Windows Server + Linux client home lab on Proxmox VE" },
  { icon: "🌐", text: "Configured DNS, DHCP, TCP/IP networking between virtual machines" },
  { icon: "🔧", text: "Troubleshot login failures, RDP access, and network adapter issues" },
  { icon: "💻", text: "Hands-on with Windows 10/11, Windows Server, Linux (Debian)" },
  { icon: "📸", text: "Documented every lab step with screenshots and GitHub READMEs" },
  { icon: "☁️", text: "Completed Cloud Computing certificate — AWS, Azure, Google Cloud" },
];

// ── About stats ────────────────────────────────────────────────
export const aboutStats = [
  { value: "5+",  sub: "Web & IT",      label: "Years Experience" },
  { value: "3",   sub: "Cloud Platforms", label: "AWS · Azure · GCP" },
  { value: "Live", sub: "Proxmox VE",   label: "Home Lab" },
  { value: "Apr", sub: "2026",          label: "CompTIA A+" },
];

// ── About paragraphs ──────────────────────────────────────────
export const aboutParagraphs = [
  "I'm a Computer Engineering graduate based in Toronto with a Cloud Computing graduate certificate from Loyalist College. I built and operate a home lab server running Proxmox VE, where I deploy Windows Server and Linux VMs to practise real IT support scenarios daily.",
  "My lab work directly mirrors help desk tasks — I've configured Active Directory, set up DNS and DHCP, troubleshot domain-join issues, diagnosed RDP connectivity failures, and used Event Viewer and Task Manager for system debugging. Everything gets documented with screenshots.",
  "Before pivoting to IT, I spent 3 years as a web designer resolving client technical issues under deadline pressure — a background that sharpened my communication, documentation, and problem-solving skills.",
];

// ── Skills (#6 — grouped, structured) ─────────────────────────
export const skills = {
  "Operating Systems": ["Windows 10/11", "Windows Server 2019/2022", "Linux (Debian)", "Proxmox VE"],
  "Networking":        ["TCP/IP", "DNS", "DHCP", "IP configuration", "LAN / Wi-Fi troubleshooting", "Remote access"],
  "Tools & Admin":     ["Active Directory", "RDP", "SSH", "Event Viewer", "Task Manager", "Group Policy basics"],
  "Cloud Platforms":   ["AWS (EC2, S3, IAM, VPC)", "Azure (AD, Storage)", "Google Cloud basics"],
  "Ticketing / ITSM":  ["ServiceNow", "Jira", "Zendesk", "Freshdesk"],
  "Hardware":          ["PC components", "BIOS / UEFI", "SSD / HDD swap", "Peripherals", "Printer support"],
};

// ── Projects — case-study format (#3) ─────────────────────────
// Each project includes: problem, environment, what I did, issues faced, fix, result, skills proven.
export const projects = [
  {
    title: "Home Lab: Windows Server & Virtualisation Environment",
    date: "03/2026 – Present",
    category: "IT Infrastructure Lab",
    featured: true,

    // Checklist #3 — case-study fields
    problem: "Needed hands-on experience with enterprise IT environments — Windows Server, Active Directory, DNS, and networking — without access to corporate hardware.",
    environment: "Lenovo laptop running Proxmox VE 8 (Type-1 hypervisor) hosting Windows Server 2022, Windows 10 client, and Debian Linux VMs on a home LAN.",
    whatIDid: [
      "Installed Proxmox VE via bootable ISO; configured virtual network bridge for inter-VM routing",
      "Deployed Windows Server 2022 VM and promoted it to Active Directory Domain Controller",
      "Created users, OUs, and Group Policy objects; joined Windows 10 client to the domain",
      "Configured DNS and DHCP server roles; verified name resolution between all VMs",
      "Enabled RDP on client VMs; tested remote connectivity from host machine",
      "Set up Wake-on-LAN and modified Linux power management for lid-closed server operation",
    ],
    issuesFaced: [
      { issue: "VM couldn't reach internet after bridge setup", fix: "Corrected gateway and DNS entries in Proxmox network config; verified with ping and nslookup" },
      { issue: "Domain join failed — 'DNS name does not exist'", fix: "Pointed client DNS to Server VM IP instead of router; join succeeded immediately" },
      { issue: "RDP connection refused on client VM", fix: "Enabled Remote Desktop via System Properties; added firewall exception; confirmed correct port 3389" },
    ],
    result: "Fully operational domain environment with centralised user management, DNS resolution, and remote access — mirroring a real enterprise help desk setup.",
    skillsProven: ["Active Directory", "DNS", "DHCP", "RDP troubleshooting", "Windows Server", "Proxmox VE", "Networking", "Group Policy"],

    tags: ["Proxmox", "Windows Server", "Active Directory", "DNS", "DHCP", "RDP", "Networking"],
    github: "https://github.com/keyur0811/technical-support-lab-notes",
    liveUrl: "",
  },
  // ── Add more projects below ────────────────────────────────
  // {
  //   title: "osTicket Help Desk Simulation",
  //   date: "05/2026",
  //   category: "Help Desk",
  //   featured: false,
  //   problem: "No hands-on ticketing system experience to show employers.",
  //   environment: "osTicket 1.18 installed on Windows Server VM in home lab.",
  //   whatIDid: ["Installed and configured osTicket", "Created SLA tiers and ticket queues", "Simulated 10+ tickets end-to-end"],
  //   issuesFaced: [{ issue: "...", fix: "..." }],
  //   result: "...",
  //   skillsProven: ["osTicket", "ITIL basics", "Ticket lifecycle management"],
  //   tags: ["osTicket", "Help Desk", "ITIL"],
  //   github: "",
  //   liveUrl: "",
  // },
];

// ── Troubleshooting Experience (#4) ───────────────────────────
// Dedicated section — shows fixing, not just building.
export const troubleshootingCases = [
  {
    icon: "🔗",
    title: "Domain Join Failure — DNS Misconfiguration",
    scenario: "Windows 10 client VM returned 'DNS name does not exist' when joining the domain.",
    steps: [
      "Ran ipconfig /all — confirmed client was using router IP as DNS, not the DC",
      "Updated DNS server address on client NIC to point to Windows Server VM IP",
      "Flushed DNS cache with ipconfig /flushdns",
      "Re-ran domain join — succeeded on first attempt",
    ],
    result: "Domain joined successfully. Documented the fix in lab notes.",
    tools: ["ipconfig", "nslookup", "DNS Settings", "Active Directory"],
  },
  {
    icon: "🖥️",
    title: "RDP Connectivity Refused on Client VM",
    scenario: "Remote Desktop connection was refused despite correct credentials.",
    steps: [
      "Checked System Properties → Remote — Remote Desktop was disabled",
      "Enabled RDP; confirmed user account was in Remote Desktop Users group",
      "Verified Windows Firewall had port 3389 exception enabled",
      "Tested connection — established immediately",
    ],
    result: "Remote Desktop operational. Added RDP enable to VM provisioning checklist.",
    tools: ["System Properties", "Windows Firewall", "RDP", "Event Viewer"],
  },
  {
    icon: "🌐",
    title: "VM Network Adapter — No Internet After Bridge Setup",
    scenario: "Proxmox VMs could communicate internally but had no external internet access.",
    steps: [
      "Checked Proxmox network config — vmbr0 bridge was missing the gateway entry",
      "Added correct gateway IP matching home router; set DNS to 8.8.8.8",
      "Restarted networking service on Proxmox host",
      "Verified with ping 8.8.8.8 and curl from inside VM",
    ],
    result: "All VMs gained full internet connectivity while retaining inter-VM routing.",
    tools: ["Proxmox Network Config", "ping", "curl", "ip route"],
  },
  {
    icon: "🔐",
    title: "User Login Failure — Locked AD Account",
    scenario: "Simulated a user unable to log in after multiple failed password attempts.",
    steps: [
      "Opened Active Directory Users and Computers on the DC",
      "Located user account — confirmed 'Account is locked out' checkbox was ticked",
      "Unlocked account and reset password following simulated policy",
      "Verified successful login from client VM",
    ],
    result: "Account restored in under 2 minutes. Documented as standard help desk procedure.",
    tools: ["Active Directory Users and Computers", "Group Policy", "Event Viewer"],
  },
  {
    icon: "📋",
    title: "Diagnosing Slow Boot with Event Viewer",
    scenario: "Windows Server VM had unexpectedly slow startup — over 4 minutes to reach desktop.",
    steps: [
      "Opened Event Viewer → Windows Logs → System",
      "Filtered for Warning and Error events around boot timestamps",
      "Found repeated timeout errors from a Windows Search service",
      "Disabled Windows Search service (unnecessary on server VM)",
    ],
    result: "Boot time reduced from ~4 min to under 90 seconds.",
    tools: ["Event Viewer", "Services.msc", "Task Manager"],
  },
  {
    icon: "🖨️",
    title: "Printer Not Detected After Driver Install",
    scenario: "USB printer was not appearing in Devices despite driver installation.",
    steps: [
      "Checked Device Manager — printer showed under 'Other Devices' with yellow warning",
      "Uninstalled existing driver; downloaded correct model-specific driver from manufacturer",
      "Ran as Administrator during install; rebooted machine",
      "Printer appeared correctly in Devices and Printers",
    ],
    result: "Printer functional. Added correct driver source to lab documentation.",
    tools: ["Device Manager", "Devices and Printers", "Driver Manager"],
  },
];

// ── Lab Notes / Writeups ──────────────────────────────────────
export const labNotes = [
  {
    title: "Setting Up Proxmox VE on a Lenovo Laptop",
    summary: "Step-by-step walkthrough of converting a Lenovo laptop into a Type-1 hypervisor — partitioning, ISO boot, initial network config, and lid-closed power tweaks.",
    tags: ["Proxmox", "Linux", "Virtualisation"],
    url: "https://github.com/keyur0811/technical-support-lab-notes",
    date: "Mar 2026",
  },
  {
    title: "Configuring Active Directory & Domain Controller",
    summary: "Installing AD DS role on Windows Server, promoting to DC, creating OUs and users, and joining a Windows 10 client to the domain.",
    tags: ["Active Directory", "Windows Server", "Domain"],
    url: "https://github.com/keyur0811/technical-support-lab-notes",
    date: "Mar 2026",
  },
  {
    title: "Configuring Inter-VM Networking in Proxmox",
    summary: "Setting up a virtual network bridge so VMs can communicate with each other and the internet — covering DNS, DHCP, and gateway configuration.",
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
];

// ── Cert Roadmap ──────────────────────────────────────────────
export const certRoadmap = [
  {
    name: "Cloud Computing",
    issuer: "Loyalist College",
    status: "completed",
    date: "Apr 2025",
    badge: "🎓",
    description: "Ontario College Graduate Certificate — AWS, Azure, GCP, and networking fundamentals.",
  },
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
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    status: "planned",
    date: "Q4 2026",
    badge: "🔒",
    description: "Appears in 70% of entry-level IT postings. DoD 8140 approved.",
  },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "planned",
    date: "2027",
    badge: "☁️",
    description: "Validates cloud fundamentals alongside the Loyalist certificate.",
  },
];

// ── Soft Skills ───────────────────────────────────────────────
export const softSkills = [
  { icon: "🗣️", title: "Customer Communication",  desc: "3+ years resolving technical issues face-to-face in high-traffic environments. Comfortable de-escalating frustrated users." },
  { icon: "🔍", title: "Troubleshooting Mindset", desc: "Systematic: isolate, reproduce, diagnose, fix, document. Applied to every lab incident — see Troubleshooting section." },
  { icon: "📝", title: "Documentation",            desc: "Every lab step is documented with commands, screenshots, and outcomes. GitHub READMEs available for all projects." },
  { icon: "⚡", title: "Fast Learner",             desc: "Completed Cloud Computing graduate cert while working part-time; concurrently self-studying CompTIA A+." },
  { icon: "🤝", title: "Team Collaboration",       desc: "Coordinated with developers and clients on multi-stakeholder web projects across two agencies." },
  { icon: "🕐", title: "Time Management",          desc: "Managed concurrent client deliverables under strict deadlines — reliable, calm under pressure." },
];

// ── Work Experience ───────────────────────────────────────────
export const experience = [
  {
    company: "Cineplex Cinemas Varsity and VIP",
    role: "Cast Member",
    type: "Part-time",
    period: "11/2023 – Present",
    bullets: [
      "Delivered customer-facing technical support for POS systems and digital ticketing in a high-volume environment",
      "Diagnosed and resolved guest-reported kiosk and checkout failures during peak hours",
      "Communicated clearly with customers to understand issues and confirm resolution",
      "Maintained operational efficiency — zero downtime incidents escalated during shifts",
    ],
  },
  {
    company: "I Vision Infotech Pvt Ltd",
    role: "Web Designer",
    type: "Full-time",
    period: "06/2021 – 07/2023",
    bullets: [
      "Designed and implemented responsive web interfaces using HTML, CSS, and JavaScript",
      "Diagnosed and resolved client-reported website performance and layout issues",
      "Collaborated cross-functionally with developers to close UI defects and improve usability",
      "Optimised assets and code to reduce page load times by ~30%",
    ],
  },
  {
    company: "Bvalvue Technologies Pvt Ltd",
    role: "Web Designer",
    type: "Full-time",
    period: "07/2020 – 05/2021",
    bullets: [
      "Designed user-focused web layouts, improving accessibility scores across client projects",
      "Conducted usability testing and implemented improvements from findings",
      "Delivered multiple concurrent projects on schedule for clients across different industries",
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

// ── Certifications ────────────────────────────────────────────
export const certifications = [
  {
    name: "CompTIA A+ (220-1101 / 220-1102)",
    issuer: "CompTIA",
    status: "In Progress",
    expected: "April 2026",
  },
];

// ── Nav links ─────────────────────────────────────────────────
export const navLinks = [
  { label: "About",            id: "about" },
  { label: "Skills",           id: "skills" },
  { label: "Projects",         id: "projects" },
  { label: "Troubleshooting",  id: "troubleshooting" },
  { label: "Lab Notes",        id: "lab-notes" },
  { label: "Experience",       id: "experience" },
  { label: "Contact",          id: "contact" },
];
