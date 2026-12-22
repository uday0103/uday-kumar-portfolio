import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { services } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

interface IServiceCard {
  index: number;
  title: string;
}

const ServiceCard: React.FC<IServiceCard> = ({ index, title }) => (
  <Tilt
    glareEnable
    tiltEnable
    tiltMaxAngleX={12}
    tiltMaxAngleY={12}
    glareColor="#aaa6c3"
    className="h-full w-full"
  >
    <motion.div
      variants={fadeIn("right", "spring", index * 0.15, 0.65)}
      className="green-pink-gradient h-full w-full rounded-[20px] p-[1px] shadow-card"
    >
      <div className="bg-tertiary flex min-h-[210px] h-full flex-col items-center justify-center gap-6 rounded-[20px] px-5 py-7 sm:min-h-[230px] sm:px-6">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#915eff]/40 bg-[#915eff]/10 text-sm font-bold tracking-wider text-[#dfd9ff] sm:h-16 sm:w-16">
          {title === "Security Operations" ? "SOC" : title === "Network Traffic Analysis" ? "NET" : title === "Threat Investigation" ? "IR" : "SEC"}
        </div>
        <h3 className="max-w-[220px] text-center text-lg font-bold leading-snug text-white sm:text-xl">
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.about} />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="text-secondary mt-4 max-w-3xl text-base leading-7 sm:text-[17px] sm:leading-[30px]"
      >
        {config.sections.about.content}
      </motion.p>

      <div className="mt-12 grid w-full grid-cols-1 items-stretch gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
