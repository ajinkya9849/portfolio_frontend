import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "FastAPI Team EOD Tracker with AI",
      description: "Advanced team task tracking application with AI-powered insights and Qdrant vector database for intelligent task categorization and reporting.",
      techStack: ["FastAPI", "Python", "AI", "Qdrant", "MySQL"],
      image: "/api/placeholder/400/250",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Outlook/Gmail AI Spam Detector",
      description: "Intelligent email classification system using machine learning to identify and filter spam emails with high accuracy across multiple email platforms.",
      techStack: ["Python", "AI/ML", "Email APIs", "Transformers"],
      image: "/api/placeholder/400/250",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "AI Shopping Agent",
      description: "Smart shopping assistant that helps users find products, compare prices, and make informed purchasing decisions using natural language processing.",
      techStack: ["Python", "AI", "API Integration", "NLP"],
      image: "/api/placeholder/400/250",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "F.R.I.D.Y Personal Assistant",
      description: "Voice-controlled personal assistant inspired by FRIDAY, capable of handling various tasks through voice commands and providing intelligent responses.",
      techStack: ["Python", "Voice Recognition", "AI", "Automation"],
      image: "/api/placeholder/400/250",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "School Management System",
      description: "Comprehensive school management platform with APIs for student enrollment, grade tracking, attendance management, and administrative tasks.",
      techStack: ["Django", "Python", "MySQL", "REST APIs"],
      image: "/api/placeholder/400/250",
      liveUrl: "#",
      githubUrl: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 fade-in-up">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={project.title}
                className={`glow-card rounded-xl overflow-hidden fade-in-up stagger-${(index % 3) + 1}`}
              >
                <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="text-6xl opacity-30">🚀</div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="skill-badge px-2 py-1 rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      size="sm"
                      className="bg-primary hover:bg-primary/90 flex-1"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <Github className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;