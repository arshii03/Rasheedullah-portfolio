import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

// You can replace this with your actual styles and utility imports
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import { backend } from "../assets";
import web from "../assets/web.png"

// ✅ Updated Experiences Array
const experiences = [
  {
    title: "Web Developer",
    company_name: "ABC Tech Solutions",
    icon: "/path-to-web-developer-icon.png", // Replace with actual path
    iconBg: "#383E56",
    date: "Jan 2024 - Present",
    points: [
      "Developed and maintained responsive websites using HTML, CSS, JavaScript, and React.",
      "Integrated REST APIs and ensured cross-browser compatibility.",
      "Collaborated with designers and backend developers to implement features.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "XYZ Innovations",
    icon: "/path-to-frontend-developer-icon.png", // Replace with actual path
    iconBg: "#E6DEDD",
    date: "Jan 2024 - present",
    points: [
      "Built interactive UI components with React.js and Tailwind CSS.",
      "Improved performance of existing web apps by optimizing code.",
      "Participated in code reviews and UI/UX feedback sessions.",
    ],
  },
  {
    title: "UI/UX Designer",
    company_name: "DesignHub Studio",
    icon: "/path-to-uiux-icon.png", // Replace with actual path
    iconBg: "#1D1836",
    date: "june 2024 - present",
    points: [
      "Designed user interfaces and user journeys using Figma and Adobe XD.",
      "Conducted user research and usability testing.",
      "Collaborated closely with developers to ensure design accuracy in implementation.",
    ],
  },
];

// ✅ Experience Card Component
const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "#1d1836",
        color: "#fff",
      }}
      contentArrowStyle={{ borderRight: "7px solid  #232631" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className='flex justify-center items-center w-full h-full'>
          <img
            src={web}
            alt={experience.company_name}
            className='w-[60%] h-[60%] object-contain'
          />
        </div>
      }
    >
      <div>
        <h3 className='text-white text-[24px] font-bold'>{experience.title}</h3>
        <p
          className='text-secondary text-[16px] font-semibold'
          style={{ margin: 0 }}
        >
          {experience.company_name}
        </p>
      </div>

      <ul className='mt-5 list-disc ml-5 space-y-2'>
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className='text-white-100 text-[14px] pl-1 tracking-wider'
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

// ✅ Main Experience Component
const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>
          What I have done so far
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Work Experience.
        </h2>
      </motion.div>

      <div className='mt-20 flex flex-col'>
        <VerticalTimeline>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`experience-${index}`}
              experience={experience}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
