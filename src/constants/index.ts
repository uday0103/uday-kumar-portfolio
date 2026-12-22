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
    title: "Security Operations Home Labs (SC-200)",
    companyName: "Microsoft SC-200 · Self-directed practice",
    icon: git,
    iconBg: "#2563EB",
    date: "Hands-on home lab experience",
    points: [
      "Completed self-directed home-lab exercises aligned with the Microsoft SC-200 Security Operations Analyst curriculum.",
      "Practised security operations concepts in a home-lab environment as part of preparation for the SC-200 certification.",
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
