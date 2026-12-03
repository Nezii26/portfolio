
function Skills() {
  const skillGroups = [
    {
      number: "01",
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Tailwind CSS"],
    },
    {
      number: "02",
      title: "Backend",
      skills: ["Java", "OOP", "JDBC", "MySQL"],
    },
    {
      number: "03",
      title: "Tools",
      skills: ["VS Code", "IntelliJ IDEA", "Git", "GitHub", "DBeaver"],
    },
    {
      number: "04",
      title: "Design",
      skills: ["UI/UX", "Figma", "Responsive Design"],
    },
  ];

  return (
    <section id="skills" className="min-h-screen bg-white px-6 md:px-20 py-24">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-purple-400 font-semibold tracking-[4px]">
            WHAT I KNOW
          </p>

          <h2 className="text-5xl font-bold text-[#8B5CF6] mt-3">
            My Skills
          </h2>

          <p className="text-gray-500 mt-4">
            Technologies and tools I work with
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {skillGroups.map((group) => (
            <div
              key={group.number}
              className="bg-[#F8F4FF] rounded-2xl p-8
              border border-purple-100
              hover:-translate-y-2 hover:shadow-xl
              hover:shadow-purple-200/50
              transition-all duration-300"
            >
              <h3 className="text-4xl font-bold text-purple-400">
                {group.number}
              </h3>

              <h4 className="text-2xl font-bold text-purple-800 mt-3 mb-5">
                {group.title}
              </h4>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white text-purple-600
                    rounded-full text-sm font-medium
                    border border-purple-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-purple-400 text-sm tracking-widest mt-14">
          CONTINUOUSLY LEARNING & IMPROVING
        </p>

      </div>
    </section>
  );
}

export default Skills;
