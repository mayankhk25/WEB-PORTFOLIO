import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const roles = ["Full Stack Developer", "Data Analytics Enthusiast", "AI & ML Explorer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="container mx-auto text-center">
        <div className="animate-float mb-8">
          <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-[hsl(var(--gradient-end))] p-1 animate-glow">
            <img 
              src={profilePhoto} 
              alt="Mayank H K" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>

        <h1 className="font-display font-bold text-5xl md:text-7xl mb-4 animate-fade-in">
          Hi, I'm <span className="text-gradient">Mayank H K</span>
          <span className="inline-block animate-[wave_1s_ease-in-out_infinite] ml-2">👋</span>
        </h1>

        <div className="h-16 mb-6">
          <p className="text-xl md:text-3xl text-foreground/80">
            I build amazing things as a{" "}
            <span className="text-primary font-semibold">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </p>
        </div>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in">
          AI & Data Science student at Global Academy of Technology, passionate about Full Stack 
          Development, Data Analytics, and building intelligent solutions that make a real impact.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
          <Button
            size="lg"
            onClick={() => scrollToSection("projects")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group"
          >
            View Projects
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10"
          >
            <Download className="mr-2" />
            Download Resume
          </Button>
        </div>
      </div>

      <style>
        {`
          @keyframes wave {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(14deg); }
            75% { transform: rotate(-14deg); }
          }
        `}
      </style>
    </section>
  );
};

export default Hero;
