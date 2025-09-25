import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import AchievementsSection from "@/components/AchievementsSection";

const Index = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <main className="flex-1">
          {/* Fixed header with sidebar trigger */}
          <header className="fixed top-0 left-0 right-0 z-40 h-16 flex items-center bg-background/90 backdrop-blur-lg border-b border-primary/20">
            <SidebarTrigger className="ml-6 p-2 hover:bg-primary/10 rounded-lg transition-colors" />
            <div className="ml-6 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary text-xl">🤖</span>
              </div>
              <span className="font-bold text-xl gradient-text">AI Engineer Portfolio</span>
            </div>
            <div className="ml-auto mr-6 flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-sm text-muted-foreground">Available for AI Projects</span>
            </div>
          </header>

          {/* Main content with proper spacing */}
          <div className="pt-16">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <AchievementsSection />
            <Contact />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Index;
