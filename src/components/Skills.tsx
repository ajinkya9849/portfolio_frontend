const Skills = () => {
  const aiSkillCategories = [
    {
      title: "Agentic AI Systems",
      skills: ["Multi-Agent Frameworks", "Autonomous Agents", "Agent Orchestration", "Swarm Intelligence", "LangChain/LangGraph"]
    },
    {
      title: "Machine Learning & AI",
      skills: ["Large Language Models", "Transformers", "Computer Vision", "Natural Language Processing", "Reinforcement Learning"]
    },
    {
      title: "Backend & APIs", 
      skills: ["FastAPI", "Django", "Flask", "Microservices", "GraphQL", "REST APIs"]
    },
    {
      title: "AI Infrastructure",
      skills: ["Vector Databases", "Qdrant", "Pinecone", "Model Deployment", "MLOps", "Kubernetes"]
    },
    {
      title: "Data & Analytics",
      skills: ["PyTorch", "TensorFlow", "Pandas", "NumPy", "Power BI", "Advanced Analytics"]
    },
    {
      title: "Frontend & Integration",
      skills: ["React", "Angular", "JavaScript", "TypeScript", "API Integration", "Real-time Systems"]
    }
  ];

  const coreExpertise = [
    { name: "Python", level: 95, icon: "🐍" },
    { name: "AI/ML", level: 92, icon: "🤖" },
    { name: "FastAPI", level: 90, icon: "⚡" },
    { name: "Agent Systems", level: 88, icon: "🧠" },
    { name: "Vector DBs", level: 85, icon: "🔄" },
    { name: "LLM Integration", level: 90, icon: "💬" }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 fade-in-up">
            AI <span className="gradient-text">Skills</span> & Expertise
          </h2>
          
          <p className="text-xl text-muted-foreground text-center mb-16 fade-in-up stagger-1 max-w-3xl mx-auto">
            Specialized in cutting-edge AI technologies, autonomous systems, and scalable solutions
          </p>

          {/* Core Expertise Bars */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-center mb-8 text-primary fade-in-up stagger-2">
              Core Technical Expertise
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {coreExpertise.map((skill, index) => (
                <div 
                  key={skill.name}
                  className={`glow-card rounded-xl p-6 fade-in-up stagger-${(index % 4) + 3}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{skill.icon}</span>
                      <span className="font-semibold text-foreground">{skill.name}</span>
                    </div>
                    <span className="text-primary font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Skill Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiSkillCategories.map((category, categoryIndex) => (
              <div 
                key={category.title}
                className={`glow-card rounded-xl p-6 fade-in-up stagger-${(categoryIndex % 4) + 1}`}
              >
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className="skill-badge px-3 py-2 rounded-lg text-sm font-medium"
                      style={{ animationDelay: `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Specializations */}
          <div className="mt-16 text-center">
            <div className="glow-card rounded-xl p-8 max-w-5xl mx-auto fade-in-up stagger-4">
              <h3 className="text-2xl font-semibold mb-6 gradient-text">
                AI Specializations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl mb-3">🤖</div>
                  <h4 className="font-semibold text-primary mb-2">Autonomous Agents</h4>
                  <p className="text-sm text-muted-foreground">Self-governing AI systems that can reason, plan, and execute tasks independently</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-3">🔗</div>
                  <h4 className="font-semibold text-secondary mb-2">Multi-Agent Systems</h4>
                  <p className="text-sm text-muted-foreground">Coordinated networks of AI agents working together to solve complex problems</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-3">⚡</div>
                  <h4 className="font-semibold text-accent mb-2">Real-time AI</h4>
                  <p className="text-sm text-muted-foreground">Low-latency AI systems for immediate decision-making and response</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;