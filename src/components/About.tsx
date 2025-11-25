import { Code2, Lightbulb, Users, Sparkles } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation",
      description: "Always exploring new technologies and pushing boundaries",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Impact",
      description: "Building solutions that make a difference",
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Learning",
      description: "Continuously expanding knowledge and skills",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaboration",
      description: "Working with teams to turn ideas into reality",
    },
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-center mb-4">
          About <span className="text-gradient">Me</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Discover my journey and what drives me forward
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="glass-card glass-hover p-8">
            <h3 className="font-display font-bold text-2xl mb-4 text-primary">
              My Journey
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              I'm a passionate AI & Data Science student at Global Academy of Technology,
              currently in my V semester. My journey began with curiosity about how machines
              can learn and adapt, leading me to explore the fascinating worlds of AI, data
              analytics, and full-stack development.
            </p>
            <p className="text-foreground/80 leading-relaxed mt-4">
              Today, I specialize in building intelligent applications using MERN stack,
              working with big data technologies like Apache Spark, and creating data-driven
              solutions powered by GenAI and machine learning.
            </p>
          </div>

          <div className="glass-card glass-hover p-8">
            <h3 className="font-display font-bold text-2xl mb-4 text-primary">
              What Drives Me
            </h3>
            <div className="space-y-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex gap-4 items-start group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                      {value.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card glass-hover p-8 text-center">
          <p className="text-foreground/80 text-lg">
            When I'm not coding, you'll find me exploring cutting-edge AI research,
            participating in data analytics simulations, or enhancing my skills through
            professional certifications from industry leaders.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
