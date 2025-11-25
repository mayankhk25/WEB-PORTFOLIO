import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const Contact = () => {
  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      href: "https://github.com",
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      href: "https://linkedin.com",
    },
    {
      icon: <Twitter className="w-5 h-5" />,
      label: "Twitter",
      href: "https://twitter.com",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      href: "mailto:your.email@example.com",
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-secondary/20">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
          Let's <span className="text-gradient">Connect</span>
        </h2>
        <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or just want to chat? I'm always open to discussing new
          opportunities and creative ideas.
        </p>

        <div className="glass-card glass-hover p-12 mb-12">
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-[hsl(var(--gradient-end))] flex items-center justify-center animate-glow">
              <Mail className="w-10 h-10 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display font-bold text-2xl mb-2">Get in Touch</h3>
              <p className="text-muted-foreground mb-6">
                Drop me an email and let's start a conversation
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                onClick={() => window.location.href = 'mailto:your.email@example.com'}
              >
                <Mail className="mr-2" />
                Send Email
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-hover px-6 py-4 flex items-center gap-3 hover:scale-105 transition-transform"
            >
              <span className="text-primary">{link.icon}</span>
              <span className="font-medium">{link.label}</span>
            </a>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border/30">
          <p className="text-muted-foreground text-sm">
            © 2025 Portfolio. Built with ❤️ using React & Tailwind CSS
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
