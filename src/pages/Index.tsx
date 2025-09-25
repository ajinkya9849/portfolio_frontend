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
          <header className="fixed top-0 left-0 right-0 z-40 h-12 flex items-center bg-background/80 backdrop-blur-md border-b border-border">
            <SidebarTrigger className="ml-4" />
            <div className="ml-4">
              <span className="font-bold gradient-text">AI Portfolio</span>
            </div>
          </header>

          {/* Main content with proper spacing */}
          <div className="pt-12">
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
