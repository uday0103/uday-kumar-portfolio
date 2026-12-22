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
    <div className="mt-10 grid w-full grid-cols-1 items-stretch gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:gap-6">
      {skillGroups.map((group) => (
        <div key={group.title} className="group flex h-full min-w-0 flex-col rounded-2xl border border-white/5 bg-tertiary p-5 shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#915eff]/60 hover:shadow-[0_12px_40px_rgba(145,94,255,0.18)] sm:p-6">
          <h3 className="mb-4 break-words text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#c4b5fd] sm:mb-5 sm:text-xl">{group.title}</h3>
          <div className="flex flex-wrap content-start gap-2 sm:gap-3">
            {group.skills.map((skill) => (
              <span key={skill} className="max-w-full cursor-default break-words rounded-full border border-[#915eff]/40 bg-[#915eff]/10 px-3 py-2 text-xs leading-snug text-[#dfd9ff] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c4b5fd] hover:bg-[#915eff]/25 hover:text-white hover:shadow-[0_6px_20px_rgba(145,94,255,0.22)] sm:text-sm">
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
