const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 fade-in-up">
            About <span className="gradient-text">Me</span>
          </h2>
          
          <div className="glow-card rounded-2xl p-8 md:p-12 fade-in-up stagger-1">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              I'm a passionate software developer with expertise in Python, AI projects, 
              full-stack development, and data analytics. I create real-world solutions 
              that make a difference.
            </p>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              With hands-on experience in Python frameworks like FastAPI, Flask, and Django, 
              I build robust applications powered by AI models and modern web technologies. 
              From automation tools to intelligent chatbots, I turn complex problems into 
              elegant solutions.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">5+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">20+</div>
                <div className="text-muted-foreground">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">10+</div>
                <div className="text-muted-foreground">Technologies Mastered</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;