const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        "React", "JavaScript", "TypeScript", "HTML5",
        "CSS3", "Tailwind CSS", "MERN Stack"
      ],
    },
    {
      title: "Backend & Data",
      skills: [
        "Node.js", "Express", "MongoDB", "Apache Spark",
        "Python", "Java", "PostgreSQL", "REST APIs"
      ],
    },
    {
      title: "AI & Analytics",
      skills: [
        "GenAI", "Data Analytics", "Machine Learning",
        "Cybersecurity", "Data Visualization", "Predictive Modeling"
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-center mb-4">
          Skills & <span className="text-gradient">Technologies</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          My technical toolkit and areas of expertise
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-card glass-hover p-8">
              <h3 className="font-display font-bold text-2xl mb-6 text-primary">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-secondary/50 hover:bg-primary/10 text-foreground rounded-lg text-sm font-medium transition-colors cursor-default border border-border/30 hover:border-primary/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 glass-card glass-hover p-8 text-center">
          <h3 className="font-display font-bold text-2xl mb-4">
            Always <span className="text-gradient">Learning</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks,
            tools, and best practices to stay at the forefront of web development.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
