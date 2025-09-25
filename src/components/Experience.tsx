const Experience = () => {
  const achievements = [
    {
      title: "Full-Stack AI Applications",
      description: "Built end-to-end applications combining Python backends with AI models for intelligent automation and data processing.",
      icon: "🤖"
    },
    {
      title: "Real-World Problem Solving",
      description: "Developed practical solutions including team tracking systems, email classification, and voice-controlled assistants.",
      icon: "🛠️"
    },
    {
      title: "API Development Excellence",
      description: "Extensive experience with FastAPI, Flask, and Django for creating robust, scalable REST APIs and microservices.",
      icon: "⚡"
    },
    {
      title: "AI Integration Specialist",
      description: "Successfully integrated various AI models, vector databases, and machine learning pipelines into production systems.",
      icon: "🧠"
    },
    {
      title: "Data Analytics & Visualization",
      description: "Proficient in extracting insights from data using Power BI, MySQL, and custom analytics dashboards.",
      icon: "📊"
    },
    {
      title: "Team Collaboration",
      description: "Led development teams and collaborated on complex projects requiring coordination between multiple stakeholders.",
      icon: "👥"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 fade-in-up">
            Experience & <span className="gradient-text">Achievements</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div 
                key={achievement.title}
                className={`glow-card rounded-xl p-6 text-center fade-in-up stagger-${(index % 3) + 1}`}
              >
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-primary">
                  {achievement.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <div className="glow-card rounded-xl p-8 max-w-4xl mx-auto fade-in-up stagger-4">
              <h3 className="text-2xl font-semibold mb-4 gradient-text">
                Professional Highlights
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With hands-on experience in real-world projects, I specialize in creating intelligent 
                solutions that bridge the gap between complex AI technologies and practical business needs. 
                My expertise spans from building sophisticated FastAPI applications with vector databases 
                to developing user-friendly frontend interfaces and comprehensive data analytics systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;