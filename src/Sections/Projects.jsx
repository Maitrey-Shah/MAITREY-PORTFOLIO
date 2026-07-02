import { useState, useContext } from "react";
import { FaCode, FaEye } from "react-icons/fa";
import { motion } from "framer-motion";
import projectsData from "../data/projectsData";
import ThemeContext from "../Components/ThemeContext";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("Websites");
  const { theme } = useContext(ThemeContext);

  // Animation variants
  const variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 40 },
  };

  return (
    <section
      id="projects"
      className={`md:mt-16 mt-8 md:px-8 px-4 ${
        theme === "dark" ? "text-white" : "text-black"
      }`}
    >
      {/* Section Title */}
      <div className="mb-8 text-left">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          exit="exit"
          variants={variants}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl font-bold outfit"
        >
          Projects
        </motion.h2>

        <motion.hr
          initial="hidden"
          whileInView="visible"
          exit="exit"
          variants={variants}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className={`border-t-4 w-24 my-2 ${
            theme === "dark" ? "border-white" : "border-black"
          }`}
        />
      </div>

      {/* Categories */}
      <div className="flex justify-center items-center mb-8 inter">
        <div
          className={`flex w-[90%] rounded-2xl shadow-lg p-3 space-x-8 justify-evenly overflow-x-auto ${
            theme === "dark"
              ? "border-gray-600 shadow-white shadow-md"
              : "shadow-gray-300 shadow-md"
          }`}
        >
          {Object.keys(projectsData).map((category) => (
            <div
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`flex flex-col items-center cursor-pointer transition-all duration-300 ${
                activeCategory === category
                  ? "bg-blue-800 text-white p-3 md:rounded-full rounded-2xl"
                  : theme === "dark"
                  ? "text-white hover:text-gray-400"
                  : "text-black hover:text-gray-600"
              }`}
            >
              <span className="md:text-lg text-sm font-semibold">
                {category}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div
        key={activeCategory}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 montserrat"
      >
        {projectsData[activeCategory].map((project, index) => (
          <motion.div
            key={index}
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={variants}
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
            viewport={{ once: false, amount: 0.1 }}
            className={`border ${
              theme === "dark"
                ? "border-gray-700 shadow-white shadow-md"
                : "border-gray-300 shadow-black shadow-md"
            } rounded-lg overflow-hidden`}
          >
            {/* Project Image */}
            <div className="relative group aspect-video overflow-hidden bg-gray-950">
              <img
                src={project.image || "/placeholder.png"}
                alt={project.title}
                className="w-full h-full object-contain object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />

              {/* Hover Icons */}
              <div className="absolute inset-0 bg-black bg-opacity-20 backdrop-blur-sm flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {project.codeLink && (
                  <a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-2xl hover:text-gray-300"
                  >
                    <FaCode />
                  </a>
                )}

                {project.demoLink && (
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-2xl hover:text-gray-300"
                  >
                    <FaEye />
                  </a>
                )}
              </div>
            </div>

            {/* Project Details */}
            <div
              className={`p-4 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <h4 className="text-xl font-semibold">{project.title}</h4>
              <p
                className={`text-sm ${
                  theme === "dark" ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {project.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
