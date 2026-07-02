const skills = [
  { name: "Java", level: 90 },
  { name: "Python", level: 80 },
  { name: "JavaScript", level: 85 },
  { name: "React", level: 80 },
  { name: "Node.js", level: 75 },
  { name: "Express.js", level: 75 },
  { name: "PostgreSQL", level: 85 },
  { name: "Git & GitHub", level: 80 },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center">
          Skills
        </h2>

        <div className="w-24 h-1 bg-cyan-400 mx-auto mt-3 mb-16"></div>

        <div className="grid md:grid-cols-2 gap-10">

          {skills.map((skill) => (

            <div key={skill.name}>

              <div className="flex justify-between mb-2">

                <h3>{skill.name}</h3>

                <span>{skill.level}%</span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-3">

                <div
                  className="bg-cyan-400 h-3 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;