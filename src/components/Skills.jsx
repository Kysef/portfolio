import SkillCard from "./SkillCard";

function Skills() {
  const skillData = [
    { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript" },
    { name: "ReactJs", icon: "https://cdn.simpleicons.org/react" },
    { name: "Laravel / CI4", icon: "https://cdn.simpleicons.org/laravel" },
    { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss" },
    { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql" },
    { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb" },
    { name: "NodeJs", icon: "https://cdn.simpleicons.org/nodedotjs" },
    { name: "Python", icon: "https://cdn.simpleicons.org/python" },
    { name: "Git / GitHub", icon: "https://cdn.simpleicons.org/github/white" },
    { name: "Figma", icon: "https://cdn.simpleicons.org/figma" },
    { name: "PowerBI", icon: "https://api.iconify.design/logos:microsoft-power-bi.svg" },
    { name: "QlikView", icon: "https://cdn.simpleicons.org/qlik" },
  ];

  return (
    <div className="flex flex-col items-center w-full text-white px-8 md:px-0 mt-4 md:mt-6">
      <div className="w-full max-w-4xl">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-2.5 w-full">
          {skillData.map((skill) => (
            <SkillCard
              key={skill.name}
              name={skill.name}
              icon={skill.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;