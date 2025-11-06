import profilePhoto from "@/assets/profile-photo.jpg";
import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";

type ApiAbout = {
  name: string;
  bio: string;
  image?: string;
};

const About = () => {
  const [about, setAbout] = useState<ApiAbout | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    apiGet<ApiAbout>("/api/about")
      .then((data) => {
        if (mounted) setAbout(data);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const currentRole = {
    position: "AI Software Engineer",
    company: "THE BAAP COMPANY",
    location: "Paregaon , Sangamner",
    period: "2023 - Present"
  };

  const highlights = [
    {
      metric: "5+",
      label: "Years in AI Development",
      description: "Deep expertise in machine learning and autonomous systems"
    },
    {
      metric: "50+",
      label: "AI Projects Delivered",
      description: "From proof-of-concept to production-ready solutions"
    },
    {
      metric: "25+",
      label: "Enterprise Clients",
      description: "Trusted by Fortune 500 companies globally"
    }
  ];

  const expertise = [
    "🤖 Autonomous AI Agent Development",
    "🧠 Multi-Agent System Architecture", 
    "⚡ Real-time AI Model Deployment",
    "🔄 Intelligent Process Automation",
    "📊 Advanced Data Analytics & Insights",
    "🚀 Scalable FastAPI Microservices"
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 fade-in-up">
            About <span className="gradient-text">{about?.name ?? "Me"}</span>
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image & Current Role */}
            <div className="fade-in-up stagger-1">
              <div className="relative max-w-md mx-auto lg:mx-0">
                <div className="relative">
                  <img
                    src={profilePhoto}
                    alt="Ajinkya Wagh - AI Engineer"
                    className="w-full h-96 object-cover rounded-2xl shadow-ai-glow"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glow-card rounded-xl p-4 backdrop-blur-sm">
                      <h3 className="font-bold text-lg gradient-text mb-1">
                        {currentRole.position}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {currentRole.company} • {currentRole.location}
                      </p>
                      <p className="text-xs text-primary mt-1">{currentRole.period}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="fade-in-up stagger-2">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-primary">
                    AI Engineer & Innovation Leader
                  </h3>
                  {loading && (
                    <p className="text-lg text-muted-foreground leading-relaxed mb-6">Loading about...</p>
                  )}
                  {error && (
                    <p className="text-lg text-destructive leading-relaxed mb-6">{error}</p>
                  )}
                  {!loading && !error && (
                    <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                      {about?.bio}
                    </p>
                  )}
                </div>

                {/* Current Contributions */}
                <div className="glow-card rounded-xl p-6">
                  <h4 className="text-lg font-semibold mb-3 text-secondary">
                    Currently Contributing To:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {expertise.map((item, index) => (
                      <div key={index} className="flex items-center text-sm text-muted-foreground">
                        <span className="mr-2">{item.split(' ')[0]}</span>
                        <span>{item.substring(item.indexOf(' ') + 1)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {highlights.map((highlight, index) => (
              <div 
                key={highlight.label}
                className={`glow-card rounded-xl p-8 text-center fade-in-up stagger-${index + 3}`}
              >
                <div className="text-4xl font-bold gradient-text mb-2">{highlight.metric}</div>
                <div className="text-lg font-semibold text-primary mb-2">{highlight.label}</div>
                <div className="text-muted-foreground text-sm leading-relaxed">{highlight.description}</div>
              </div>
            ))}
          </div>

          {/* Mission Statement */}
          <div className="mt-16 text-center">
            <div className="glow-card rounded-xl p-8 max-w-4xl mx-auto fade-in-up stagger-4">
              <h3 className="text-2xl font-semibold mb-4 gradient-text">
                My Mission
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To push the boundaries of what's possible with AI by creating intelligent, autonomous systems 
                that amplify human capabilities and solve real-world challenges. I believe in building AI that 
                doesn't just process data, but truly understands context, makes decisions, and takes meaningful action.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;