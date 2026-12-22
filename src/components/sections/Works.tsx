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
  <motion.div variants={fadeIn("up", "spring", index * 0.25, 0.65)}>
    <Tilt glareEnable tiltEnable tiltMaxAngleX={18} tiltMaxAngleY={18} glareColor="#aaa6c3">
      <div className="bg-tertiary w-full rounded-2xl p-5 sm:w-[320px]">
        <div className="relative h-[190px] w-full">
          <img src={image} alt="" className="h-full w-full rounded-2xl object-cover" />
          <a
            href={sourceCodeLink}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${name} source code on GitHub`}
            className="black-gradient absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full"
          >
            <img src={github} alt="" className="h-1/2 w-1/2 object-contain" />
          </a>
        </div>
        <div className="mt-5">
          <h3 className="text-[24px] font-bold text-white">{name}</h3>
          <p className="text-secondary mt-2 text-[14px] leading-6">{description}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p key={tag.name} className={`text-[13px] ${tag.color}`}>#{tag.name}</p>
          ))}
        </div>
      </div>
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
    <div id="projects" className="mt-16 flex w-full flex-wrap gap-7">
      {projects.map((project, index) => (
        <ProjectCard key={project.name} index={index} {...project} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Works, "projects");
