import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { github } from "../../assets";
import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TProject } from "../../types";

const ProjectCard: React.FC<{ index: number } & TProject> = ({
  index,
  name,
  description,
  tags,
  image,
  sourceCodeLink,
}) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.2, 0.65)}
    className="h-full w-full"
  >
    <Tilt
      glareEnable
      tiltEnable
      tiltMaxAngleX={12}
      tiltMaxAngleY={12}
      glareColor="#aaa6c3"
      className="h-full"
    >
      <article className="bg-tertiary flex h-full min-h-[560px] flex-col overflow-hidden rounded-2xl border border-white/10 p-4 shadow-card transition-colors duration-300 hover:border-[#915eff]/60">
        <div className="h-[190px] w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b1024]">
          <img
            src={image}
            alt={`${name} project illustration`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col pt-5">
          <h3 className="min-h-[58px] text-[21px] font-bold leading-snug text-white">
            {name}
          </h3>
          <p className="text-secondary mt-2 min-h-[118px] text-[14px] leading-6">
            {description}
          </p>
          <div className="mt-auto flex min-h-[68px] flex-wrap content-start gap-2 pt-3">
            {tags.map((tag) => (
              <span
                key={tag.name}
                className={`rounded-full border border-white/10 bg-[#15112b] px-3 py-1.5 text-[12px] ${tag.color}`}
              >
                #{tag.name}
              </span>
            ))}
          </div>
          <a
            href={sourceCodeLink}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#915eff]/60 bg-[#915eff]/10 text-sm font-semibold text-white transition-colors hover:bg-[#915eff]/25"
          >
            <img src={github} alt="" className="h-5 w-5 object-contain" />
            View source on GitHub
          </a>
        </div>
      </article>
    </Tilt>
  </motion.div>
);

const Works = () => (
  <>
    <Header useMotion={true} {...config.sections.works} />
    <motion.p
      variants={fadeIn("", "", 0.1, 1)}
      className="text-secondary mt-3 max-w-3xl text-[17px] leading-[30px]"
    >
      {config.sections.works.content}
    </motion.p>
    <div className="mt-14 grid w-full grid-cols-1 items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project, index) => (
        <ProjectCard key={project.name} index={index} {...project} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Works, "projects");
