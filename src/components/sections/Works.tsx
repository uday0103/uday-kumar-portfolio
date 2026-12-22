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
    variants={fadeIn("up", "spring", index * 0.15, 0.65)}
    className="h-full min-w-0 w-full"
  >
    <Tilt
      glareEnable
      tiltEnable
      tiltMaxAngleX={8}
      tiltMaxAngleY={8}
      glareColor="#aaa6c3"
      className="h-full w-full"
    >
      <article className="bg-tertiary flex h-full min-h-[500px] flex-col overflow-hidden rounded-2xl border border-white/10 p-3 shadow-card transition-colors duration-300 hover:border-[#915eff]/60 sm:min-h-[520px] sm:p-4">
        <div className="aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b1024]">
          <img
            src={image}
            alt={`${name} project illustration`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col pt-4 sm:pt-5">
          <h3 className="break-words text-xl font-bold leading-snug text-white sm:min-h-[3.5rem] sm:text-[21px]">
            {name}
          </h3>
          <p className="text-secondary mt-2 flex-1 text-sm leading-6">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap content-start gap-2">
            {tags.map((tag) => (
              <span
                key={tag.name}
                className={`rounded-full border border-white/10 bg-[#15112b] px-3 py-1.5 text-xs leading-snug ${tag.color}`}
              >
                #{tag.name}
              </span>
            ))}
          </div>
          <a
            href={sourceCodeLink}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#915eff]/60 bg-[#915eff]/10 px-3 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-[#915eff]/25"
          >
            <img src={github} alt="" className="h-5 w-5 shrink-0 object-contain" />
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
      className="text-secondary mt-3 max-w-3xl text-base leading-7 sm:text-[17px] sm:leading-[30px]"
    >
      {config.sections.works.content}
    </motion.p>
    <div className="mt-10 grid w-full grid-cols-1 items-stretch gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
      {projects.map((project, index) => (
        <ProjectCard key={project.name} index={index} {...project} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Works, "projects");
