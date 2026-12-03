
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Student Management System",
    category: "Java Application",
    description: "A Java-based system designed to manage student records and academic information.",
    features: ["Student Registration", "Academic Performance", "Batch Management"],
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1000",
    link: "https://github.com/Nezii26/student-management-system.git",
  },
  {
    title: "Water Level Observer",
    category: "Java Application",
    description: "A water level monitoring system with visual indicators and alert notifications.",
    features: ["Level Monitoring", "Visual Indicators", "Alarm Notifications"],
    image: "https://images.unsplash.com/photo-1530053969600-caed2596d242?w=1000",
    link: "https://github.com/Nezii26/water_level_monitor.git",
  },
  {
    title: "Basic Calculator",
    category: "Web Development",
    description: "A simple calculator built using HTML, CSS and JavaScript.",
    features: ["Arithmetic Operations", "Calculation History", "Simple UI"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000",
    link: "https://github.com/Nezii26/calculator_js_html_css.git",
  },
  {
    title: "Chat Application",
    category: "Java Application",
    description: "A Java Swing chat application that supports user-to-user messaging.",
    features: ["Add Users", "Multiple Chat Windows", "Messaging"],
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=1000",
    link: "https://github.com/Nezii26/chat_Application_swing.git",
  },
  {
    title: "Weather Application",
    category: "Web Development",
    description: "A weather application that displays weather information using an API.",
    features: ["Weather Information", "City Search", "Dynamic Results"],
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1000",
    link: "https://github.com/Nezii26/weather_app.git",
  },
  {
    title: "POS System",
    category: "Web Development",
    description: "A point-of-sale application for managing products, customers and orders.",
    features: ["Product Management", "Order Handling", "Bill Calculation"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000",
    link: null,
  },
  {
    title: "Personal Portfolio",
    category: "Web Development",
    description: "A personal portfolio website showcasing skills, projects and experience.",
    features: ["Personal Introduction", "Skills Showcase", "Project Gallery"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000",
    link: "https://github.com/Nezii26/portfolio_n.git",
  },
  {
    title: "AI Chat-BOT",
    category: "AI Application",
    description: "An interactive chatbot that provides responses through a simple chat interface.",
    features: ["AI-Powered Responses", "Real-Time Chat", "User-Friendly Interface"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000",
    link: "https://github.com/Nezii26/chat_bot.git",
  },
];

function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="projects"
      className="min-h-screen bg-white px-6 md:px-16 py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-purple-400 font-semibold tracking-[5px]">
            MY RECENT WORK
          </p>

          <h2 className="text-5xl font-bold text-[#8B5CF6] mt-3">
            Projects
          </h2>

          <p className="text-gray-500 mt-4">
            Explore some of the projects I have worked on
          </p>
        </div>

        {/* Gallery */}
        <div className="w-full overflow-x-auto pb-5">
          <div className="flex gap-3 min-w-[850px] h-[420px]">

            {projects.map((project, index) => {
              const isActive = activeIndex === index;

              return (
                <motion.div
                  key={project.title}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  animate={{
                    flex: isActive ? "4 1 0%" : "0 0 76px",
                  }}
                  transition={{
                    duration: 0.5,
                    ease: "easeInOut",
                  }}
                  className="relative min-w-[76px] md:min-w-0 h-full
                  overflow-hidden rounded-2xl cursor-pointer
                  border border-purple-100 shadow-lg shadow-purple-100/40"
                  style={{
                    backgroundImage: `url(${project.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >

                  {/* Dark overlay */}
                  <div className={`absolute inset-0 transition-all duration-500
                    ${isActive
                      ? "bg-gradient-to-t from-black/90 via-black/40 to-black/10"
                      : "bg-black/50"
                    }`}
                  />

                  {/* Active project content */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex flex-col justify-end
                        p-6 md:p-8 text-white"
                      >
                        <span className="text-purple-300 text-xs font-bold
                          tracking-[3px] uppercase mb-3">
                          {project.category}
                        </span>

                        <h3 className="text-xl md:text-2xl font-bold mb-3">
                          {project.title}
                        </h3>

                        <p className="text-gray-200 text-sm leading-6 mb-4
                          max-w-md">
                          {project.description}
                        </p>

                        <ul className="text-gray-200 text-xs space-y-2 mb-5">
                          {project.features.map((feature) => (
                            <li key={feature}>✦ {feature}</li>
                          ))}
                        </ul>

                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-2 text-purple-200
                            font-semibold text-sm hover:text-white transition"
                          >
                            View Project
                            <ArrowRight size={17} />
                          </a>
                        ) : (
                          <span className="text-purple-200 text-sm font-semibold">
                            Coming Soon
                          </span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Small card number */}
                  {!isActive && (
                    <span className="absolute bottom-5 left-1/2
                      -translate-x-1/2 text-white font-bold text-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  )}

                </motion.div>
              );
            })}

          </div>
        </div>

        <p className="text-center text-purple-400 text-xs
          tracking-[3px] mt-8">
          HOVER OVER A PROJECT TO EXPLORE
        </p>

      </div>
    </section>
  );
}

export default Projects;
