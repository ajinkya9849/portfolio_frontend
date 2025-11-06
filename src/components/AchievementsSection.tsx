import { Award, Users, Code, Zap, Target, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";

type ApiAchievement = { title: string; year: number };

const AchievementsSection = () => {
  const [achievements, setAchievements] = useState<ApiAchievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    apiGet<ApiAchievement[]>("/api/achievements")
      .then((data) => { if (mounted) setAchievements(data); })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  const stats = [
    { label: "AI Projects Deployed", value: "50+", icon: "🚀" },
    { label: "Enterprise Clients", value: "25+", icon: "🏢" },
    { label: "Team Members Led", value: "15+", icon: "👥" },
    { label: "Performance Improvement", value: "300%", icon: "⚡" }
  ];

  return (
    <section id="achievements" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 fade-in-up">
            <span className="gradient-text">Achievements</span> & Recognition
          </h2>
          
          <p className="text-xl text-muted-foreground text-center mb-16 fade-in-up stagger-1 max-w-3xl mx-auto">
            Recognized for excellence in AI development, leadership, and innovation across the industry
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className={`glow-card rounded-xl p-6 text-center fade-in-up stagger-${(index % 4) + 1}`}
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Achievements Grid (from API) */}
          {loading && <div className="text-center text-muted-foreground">Loading achievements...</div>}
          {error && <div className="text-center text-destructive">{error}</div>}
          {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {achievements.map((achievement, index) => (
                <div 
                  key={`${achievement.title}-${achievement.year}`}
                  className={`glow-card rounded-xl p-6 fade-in-up stagger-${(index % 3) + 1}`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded">
                          Achievement
                        </span>
                        <span className="text-xs text-muted-foreground">{achievement.year}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-primary mb-2">
                        {achievement.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="glow-card rounded-xl p-8 max-w-4xl mx-auto fade-in-up stagger-4">
              <h3 className="text-2xl font-semibold mb-4 gradient-text">
                Ready to Innovate Together?
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Let's discuss how my expertise in AI, agentic systems, and enterprise solutions 
                can drive innovation and growth for your next project.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  Start a Conversation
                </button>
                <button className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105">
                  Download Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;