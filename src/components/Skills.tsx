import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";

type ApiSkillCategory = { category: string; skills: string[] };

const Skills = () => {
  const [categories, setCategories] = useState<ApiSkillCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    apiGet<ApiSkillCategory[]>("/api/skills")
      .then((data) => {
        if (mounted) setCategories(data);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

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

          {loading && <div className="text-center text-muted-foreground mb-8">Loading skills...</div>}
          {error && <div className="text-center text-destructive mb-8">{error}</div>}
          
          {/* Skill Categories (from API) */}
          {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, categoryIndex) => (
              <div 
                key={category.category}
                className={`glow-card rounded-xl p-6 fade-in-up stagger-${(categoryIndex % 4) + 1}`}
              >
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  {category.category}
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
          )}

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