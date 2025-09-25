const Skills = () => {
  const skillCategories = [
    {
      title: "Backend Development",
      skills: ["Python", "FastAPI", "Django", "Flask", "REST APIs"]
    },
    {
      title: "AI & Machine Learning",
      skills: ["Transformers", "LLMs", "Chatbots", "Data Analysis", "Vector DB"]
    },
    {
      title: "Frontend Development", 
      skills: ["HTML", "CSS", "JavaScript", "Angular", "Responsive Design"]
    },
    {
      title: "Database & Analytics",
      skills: ["MySQL", "SQLite", "PostgreSQL", "Power BI", "Data Visualization"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Qdrant", "API Integration", "Automation", "Git", "Docker"]
    },
    {
      title: "Specialized Skills",
      skills: ["Voice Control", "Email Processing", "Task Tracking", "School Management"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 fade-in-up">
            My <span className="gradient-text">Skills</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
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
        </div>
      </div>
    </section>
  );
};

export default Skills;