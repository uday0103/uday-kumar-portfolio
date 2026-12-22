import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { config } from "../../constants/config";

const skillGroups = [
  {
    title: "Security Operations & SIEM",
    skills: ["Microsoft Sentinel", "Microsoft Defender XDR", "Splunk", "SIEM Monitoring", "Alert Triage", "Log Analysis", "Incident Investigation", "Threat Detection"],
  },
  {
    title: "Network Security & Analysis",
    skills: ["Nmap", "Wireshark", "TCP/IP", "DNS", "HTTP/HTTPS", "OSI Model", "Ports & Protocols", "IDS/IPS", "Firewalls"],
  },
  {
    title: "Security Fundamentals",
    skills: ["MITRE ATT&CK", "Phishing Analysis", "Malware Fundamentals", "Credential Theft", "Indicators of Compromise"],
  },
  {
    title: "Platforms & Development",
    skills: ["Kali Linux", "Windows", "Linux", "Python", "SQL", "Java", "Burp Suite"],
  },
];

const Tech = () => (
  <>
    <Header useMotion={true} {...config.sections.skills} />
    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
      {skillGroups.map((group) => (
        <div key={group.title} className="bg-tertiary rounded-2xl border border-white/5 p-6 shadow-card">
          <h3 className="mb-5 text-xl font-bold text-white">{group.title}</h3>
          <div className="flex flex-wrap gap-3">
            {group.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-[#915eff]/40 bg-[#915eff]/10 px-3 py-2 text-sm text-[#dfd9ff]">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </>
);

export default SectionWrapper(Tech, "tech");
