import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  git,
} from "../assets";

export const navLinks: TNavLink[] = [
  { id: "about", title: "About" },
  { id: "tech", title: "Skills" },
  { id: "work", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const services: TService[] = [
  { title: "Security Operations", icon: backend },
  { title: "Network Traffic Analysis", icon: web },
  { title: "Threat Investigation", icon: creator },
  { title: "Security Engineering", icon: mobile },
];

const technologies: TTechnology[] = [
  { name: "Microsoft Sentinel", icon: backend },
  { name: "Microsoft Defender XDR", icon: web },
  { name: "Splunk", icon: backend },
  { name: "Nmap", icon: git },
  { name: "Wireshark", icon: web },
  { name: "Burp Suite", icon: creator },
  { name: "Kali Linux", icon: git },
  { name: "Python", icon: backend },
  { name: "TCP/IP & DNS", icon: web },
  { name: "MITRE ATT&CK", icon: creator },
];

const experiences: TExperience[] = [
  {
    title: "Java Full Stack Intern",
    companyName: "CodeTantra",
    icon: git,
    iconBg: "#383E56",
    date: "Internship",
    points: [
      "Developed full-stack web applications using Java, Spring Boot, and MySQL.",
      "Built REST APIs supporting CRUD operations and worked on SQL query optimization.",
      "Gained practical experience working with application development workflows and backend systems.",
    ],
  },
  {
    title: "SOC Level 1 Practical Training",
    companyName: "TryHackMe · Hands-on Labs",
    icon: git,
    iconBg: "#E6DEDD",
    date: "Practical security lab experience",
    points: [
      "Completed 30+ hands-on labs focused on SIEM monitoring, alert triage, log analysis, and incident investigation.",
      "Practised investigating phishing scenarios, suspicious activity, and potential security threats in guided lab environments.",
      "Practised identifying indicators of compromise (IOCs) and relating observed activity to the MITRE ATT&CK framework.",
      "Used Wireshark in practical exercises to inspect network traffic and investigate suspicious communication patterns.",
      "Recorded investigation findings and practised documenting relevant evidence for escalation.",
    ],
  },
  {
    title: "Networking & Network Security Labs",
    companyName: "Self-directed Home Labs",
    icon: git,
    iconBg: "#2563EB",
    date: "Hands-on practice",
    points: [
      "Practised TCP/IP, the OSI model, DNS, HTTP/HTTPS, and common network ports and protocols.",
      "Used Nmap for network scanning and service enumeration, and Wireshark to inspect and analyse packet captures.",
      "Explored firewall concepts and IDS/IPS detection and prevention fundamentals in lab environments.",
    ],
  },
  {
    title: "Linux & Windows Security Labs",
    companyName: "Self-directed Home Labs",
    icon: git,
    iconBg: "#2563EB",
    date: "Hands-on practice",
    points: [
      "Practised Linux command-line operations, file permissions, user and process management, and system services.",
      "Reviewed Linux logs and Windows Event Viewer records to understand system activity and investigate security-relevant events.",
      "Performed Windows security investigation exercises using available event and system evidence.",
    ],
  },
  {
    title: "SOC Monitoring & SIEM Labs",
    companyName: "Self-directed Home Labs",
    icon: git,
    iconBg: "#2563EB",
    date: "Hands-on practice",
    points: [
      "Practised SIEM workflows using Microsoft Sentinel and Splunk, including searching and reviewing security data.",
      "Wrote and explored Kusto Query Language (KQL) queries for security log investigation.",
      "Worked through alert triage and incident investigation exercises, including reviewing evidence and determining next steps.",
    ],
  },
  {
    title: "Microsoft Security & Threat Hunting Labs",
    companyName: "Microsoft SC-200 · Self-directed practice",
    icon: git,
    iconBg: "#2563EB",
    date: "SC-200-aligned home labs",
    points: [
      "Completed self-directed home-lab exercises aligned with the Microsoft SC-200 Security Operations Analyst curriculum.",
      "Practised Microsoft Sentinel and Microsoft Defender XDR workflows, including security monitoring and investigation.",
      "Explored threat-hunting concepts and investigation-led analysis in a home-lab environment.",
    ],
  },
  {
    title: "Threat Investigation & Digital Forensics Labs",
    companyName: "Self-directed Home Labs",
    icon: git,
    iconBg: "#2563EB",
    date: "Hands-on practice",
    points: [
      "Practised phishing investigation, IOC identification, and mapping observed behaviours to the MITRE ATT&CK framework.",
      "Completed malware-analysis learning exercises and investigated PCAP evidence using network-forensics techniques.",
      "Practised documenting investigation observations and analysing evidence relevant to security incidents.",
    ],
  },
  {
    title: "Web Application Security & Automation Labs",
    companyName: "Self-directed Home Labs",
    icon: git,
    iconBg: "#2563EB",
    date: "Hands-on practice",
    points: [
      "Used Burp Suite in web application security exercises and explored vulnerability classes from the OWASP Top 10.",
      "Practised Python scripting for security-related tasks, log parsing, and basic automation.",
      "Used SQL queries in security-related exercises and worked with structured log data.",
    ],
  },
];

const testimonials: TTestimonial[] = [];

const projects: TProject[] = [
  {
    name: "NetForensix",
    description:
      "A network forensics and SOC investigation platform for authorized PCAP/PCAPNG evidence. Includes Scapy-based packet summaries, explainable detections, alert-to-incident workflows, analyst notes, timelines, and JSON evidence reports.",
    tags: [
      { name: "Network Forensics", color: "blue-text-gradient" },
      { name: "Scapy", color: "green-text-gradient" },
      { name: "FastAPI", color: "pink-text-gradient" },
      { name: "Supabase", color: "blue-text-gradient" },
    ],
    image: "/images/netforensix.svg",
    sourceCodeLink: "https://github.com/uday0103/NetForensix",
  },
  {
    name: "Privacy Protection & Intrusion Avoidance",
    description:
      "A cloudlet-based medical data exchange project focused on protecting sensitive information through NTRU encryption and an intrusion detection system for identifying potential unauthorized access.",
    tags: [
      { name: "NTRU Encryption", color: "blue-text-gradient" },
      { name: "IDS", color: "green-text-gradient" },
      { name: "Data Security", color: "pink-text-gradient" },
    ],
    image: "/images/privacy-security.svg",
    sourceCodeLink:
      "https://github.com/uday0103/Privacy-Protection-and-Intrusion-Avoidance",
  },
  {
    name: "Tourly – Travel Booking System",
    description:
      "A Java full-stack travel booking application built with Spring Boot and MySQL, featuring role-based access control, booking workflows, and REST APIs for user and admin operations.",
    tags: [
      { name: "Java", color: "blue-text-gradient" },
      { name: "Spring Boot", color: "green-text-gradient" },
      { name: "MySQL", color: "pink-text-gradient" },
    ],
    image: "/images/tourly.svg",
    sourceCodeLink: "https://github.com/uday0103/Tourly-Java-Full-Stack",
  },
];

export { services, technologies, experiences, testimonials, projects };
