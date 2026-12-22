import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import "react-vertical-timeline-component/style.min.css";

import { experiences } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { TExperience } from "../../types";
import { config } from "../../constants/config";

const ExperienceCard: React.FC<TExperience> = (experience) => (
  <VerticalTimelineElement
    contentStyle={{ background: "#1d1836", color: "#fff" }}
    contentArrowStyle={{ borderRight: "7px solid #232631" }}
    date={experience.date}
    iconStyle={{ background: experience.iconBg }}
    icon={
      <div className="flex h-full w-full items-center justify-center text-[10px] font-bold tracking-wide text-white sm:text-xs">
        {experience.companyName === "CodeTantra" ? "CT" : "LAB"}
      </div>
    }
  >
    <div className="min-w-0">
      <h3 className="break-words text-xl font-bold leading-snug text-white sm:text-2xl">{experience.title}</h3>
      <p className="text-secondary mt-1 break-words text-sm font-semibold sm:text-base" style={{ marginBottom: 0 }}>
        {experience.companyName}
      </p>
    </div>
    <ul className="ml-4 mt-4 list-disc space-y-2 sm:ml-5 sm:mt-5">
      {experience.points.map((point, index) => (
        <li key={`experience-point-${index}`} className="break-words pl-1 text-[13px] leading-6 tracking-normal text-white-100 sm:text-sm sm:tracking-wide">
          {point}
        </li>
      ))}
    </ul>
  </VerticalTimelineElement>
);

const Experience = () => (
  <>
    <Header useMotion={true} {...config.sections.experience} />
    <div className="mt-10 flex min-w-0 flex-col sm:mt-16">
      <VerticalTimeline>
        {experiences.map((experience, index) => (
          <ExperienceCard key={index} {...experience} />
        ))}
      </VerticalTimeline>
    </div>
  </>
);

export default SectionWrapper(Experience, "work");
