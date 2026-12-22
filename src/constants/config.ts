type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: { span: string; placeholder: string };
      email: { span: string; placeholder: string };
      message: { span: string; placeholder: string };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
    skills: TSection;
  };
};

export const config: TConfig = {
  html: {
    title: "Uday Kumar | Cybersecurity Analyst Portfolio",
    fullName: "Uday Kumar Botlagunta",
    email: "23kq5a0501cse@gmail.com",
  },
  hero: {
    name: "Uday Kumar",
    p: [
      "Cybersecurity Analyst | SOC Operations",
      "Network Security | Threat Investigation",
    ],
  },
  contact: {
    p: "Let's connect",
    h2: "Contact.",
    form: {
      name: { span: "Your Name", placeholder: "What's your name?" },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "How can we work together?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "About Me.",
      content: `I'm a 2026 Computer Science and Engineering graduate focused on cybersecurity and security operations. I have hands-on lab experience in SIEM monitoring, alert triage, log analysis, network traffic investigation, and incident investigation. I have worked with Microsoft Sentinel, Microsoft Defender XDR, Splunk, Nmap, and Wireshark, and I enjoy building practical security tools that help analysts investigate network activity and potential threats.`,
    },
    experience: {
      p: "Industry internship and self-directed technical practice",
      h2: "Experience & Home Labs.",
    },
    feedbacks: {
      p: "Credentials",
      h2: "Certifications.",
    },
    works: {
      p: "Selected work",
      h2: "Cybersecurity Projects.",
      content: `A selection of projects that demonstrate my interest in security engineering, network forensics, secure application design, and practical problem-solving. Explore the source repositories and the NetForensix live application for implementation details.`,
    },
    skills: {
      p: "Technical capabilities",
      h2: "Skills & Tools.",
    },
  },
};
