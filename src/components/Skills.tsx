"use client";
import "../styles/components.css";

const skills = [
  { name: "HTML", rating: 100, icon: "/icons/html.png" },
  { name: "CSS", rating: 95, icon: "/icons/css.png" },
  { name: "JavaScript", rating: 90, icon: "/icons/javascript.png" },
  { name: "React", rating: 94, icon: "/icons/react.png" },
  { name: "Redux", rating: 88, icon: "/icons/redux.png" },
  { name: "Next.js", rating: 89, icon: "/icons/nextJS.png" },
  { name: "TypeScript", rating: 85, icon: "/icons/javascript.png" },
  { name: "Node.js", rating: 84, icon: "/icons/nodejs.png" },
  { name: "Express.js", rating: 90, icon: "/icons/expressjs.png" },
  { name: "REST API's", rating: 83, icon: "/icons/restApi.png" },
  { name: "GraphQL", rating: 80, icon: "/icons/graphql.png" },
  { name: "Tailwind", rating: 95, icon: "/icons/tailwind.png" },
  { name: "Bootstrap", rating: 95, icon: "/icons/bootstrap.png" },
  { name: "Python", rating: 58, icon: "/icons/python.png" },
  { name: "SQL", rating: 88, icon: "/icons/sql.png" },
  { name: "MongoDB", rating: 77, icon: "/icons/mongodb.png" },
  { name: "Java", rating: 70, icon: "/icons/java.png" },
  { name: "Spring Boot", rating: 65, icon: "/icons/springboot.png" },
  { name: "AWS", rating: 65, icon: "/icons/aws.png" },
];

export default function Skills() {
  return (
    <section id="skills" className="text-black bg-white">
      <hr />
      <div className="relative z-10 py-12 max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-10 text-center">Skill Set</h2>

        {/* ✅ 4 Skills per row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => {
            const fillWidth = `${skill.rating}%`;
            return (
              <div key={index} className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      width={24}
                      height={24}
                      className="object-contain"
                    />
                    <span className="font-medium">{skill.name}</span>
                  </div>
                  {/* <span className="text-sm opacity-90">{skill.rating}%</span> */}
                </div>

                {/* Progress bar */}
                <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full animate-stripes"
                    style={{
                      width: fillWidth,
                      backgroundImage: `
                      repeating-linear-gradient(
                        135deg,
                        #6366f1 0px,
                        #6366f1 8px,
                        #8b5cf6 8px,
                        #8b5cf6 16px
                      )
                    `,
                      backgroundSize: "40px 40px",
                      backgroundRepeat: "repeat",
                      backgroundPosition: "0 0",
                      transition: "width 0.8s ease-in-out",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
