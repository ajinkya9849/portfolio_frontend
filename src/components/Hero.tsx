import { Button } from "@/components/ui/button";
import { ChevronDown, Bot } from "lucide-react";
import heroImage from "@/assets/hero-tech-bg.jpg";

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center neural-bg">
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <Bot className="w-16 h-16 text-primary mr-4 animate-pulse" />
            <div className="text-6xl">🤖</div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 fade-in-up">
            Hi, I'm{" "}
            <span className="gradient-text">
              Ajinkya Wagh
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 fade-in-up stagger-1 leading-relaxed">
            <span className="text-primary font-semibold">AI Engineer</span> • <span className="text-secondary font-semibold">Agentic Systems Developer</span> • <span className="text-accent font-semibold">Full-Stack AI Solutions</span>
          </p>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 fade-in-up stagger-1 leading-relaxed max-w-4xl mx-auto">
            Specializing in <span className="text-primary">Autonomous AI Agents</span>, <span className="text-secondary">Multi-Agent Systems</span>, 
            <span className="text-accent"> LLM Integration</span>, and <span className="text-primary">Intelligent Automation</span> with Python, FastAPI, and cutting-edge AI frameworks
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in-up stagger-2">
            <Button 
              onClick={scrollToProjects}
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              View My Work
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Download CV
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-primary" />
      </div>
    </section>
  );
};

export default Hero;