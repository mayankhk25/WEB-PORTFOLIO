import { Award, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Certifications = () => {
  const certifications = [
    {
      title: "JavaScript",
      issuer: "Infosys",
      date: "August 2025",
      description: "Comprehensive JavaScript programming certification covering modern ES6+ features and best practices.",
      pdfUrl: "/certificates/infosys-javascript-certification.pdf",
      logo: "Infosys",
    },
    {
      title: "Cyber Job Simulation",
      issuer: "Deloitte via Forage",
      date: "September 2025",
      description: "Practical cybersecurity tasks simulation covering real-world security challenges.",
      pdfUrl: "/certificates/deloitte-cyber-security-certification.pdf",
      logo: "Deloitte",
    },
    {
      title: "GenAI Powered Data Analytics",
      issuer: "Tata via Forage",
      date: "October 2025",
      description: "Job simulation covering exploratory data analysis, AI-driven predictions, and collections strategy.",
      pdfUrl: "/certificates/tata-genai-analytics-certification.pdf",
      logo: "TATA",
    },
    {
      title: "Apache Spark for Java Developers",
      issuer: "Udemy",
      date: "October 2025",
      description: "21.5 hours comprehensive course on Apache Spark with Java development.",
      pdfUrl: "/certificates/apache-spark-certification.pdf",
      logo: "Udemy",
    },
    {
      title: "Mastering Full Stack Development Using MERN",
      issuer: "Global Academy of Technology",
      date: "November 2025",
      description: "5-day intensive value-added program on MERN stack development.",
      pdfUrl: "/certificates/mern-stack-certification.pdf",
      logo: "GAT",
    },
  ];

  return (
    <section id="certifications" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-center mb-4">
          Certifications & <span className="text-gradient">Achievements</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Professional certifications and completed courses
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="glass-card glass-hover p-6 group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Award className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-2">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-semibold text-primary">{cert.logo}</span>
                    <span>•</span>
                    <span>{cert.date}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {cert.description}
              </p>

              <Button
                size="sm"
                variant="outline"
                className="w-full border-primary/50 hover:bg-primary/10"
                onClick={() => window.open(cert.pdfUrl, '_blank')}
              >
                <Download className="w-4 h-4 mr-2" />
                View Certificate
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 glass-card glass-hover p-8 text-center">
          <Award className="w-12 h-12 mx-auto mb-4 text-primary" />
          <h3 className="font-display font-bold text-2xl mb-2">
            Continuous <span className="text-gradient">Learning</span>
          </h3>
          <p className="text-muted-foreground">
            Committed to staying updated with the latest technologies and industry best practices
            through continuous learning and professional development.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
