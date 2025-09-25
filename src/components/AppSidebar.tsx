import { useState } from "react";
import { 
  Home, 
  User, 
  Brain, 
  FolderOpen, 
  Briefcase, 
  Trophy, 
  Mail, 
  Bot,
  Cpu,
  Network
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import profilePhoto from "@/assets/profile-photo.jpg";

const navigationItems = [
  { title: "Home", url: "#hero", icon: Home },
  { title: "About", url: "#about", icon: User },
  { title: "AI Skills", url: "#skills", icon: Brain },
  { title: "Projects", url: "#projects", icon: FolderOpen },
  { title: "Experience", url: "#experience", icon: Briefcase },
  { title: "Achievements", url: "#achievements", icon: Trophy },
  { title: "Contact", url: "#contact", icon: Mail },
];

const aiExpertise = [
  { title: "AI Agents", icon: Bot },
  { title: "Neural Networks", icon: Cpu },
  { title: "Vector DBs", icon: Network },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Sidebar className={collapsed ? "w-16" : "w-72"} collapsible="icon">
      <SidebarContent className="bg-sidebar-background border-r border-sidebar-border">
        {/* Profile Section */}
        {!collapsed && (
          <div className="p-6 border-b border-sidebar-border">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-4">
                <img
                  src={profilePhoto}
                  alt="Ajinkya Wagh"
                  className="w-20 h-20 rounded-full border-2 border-primary shadow-ai-glow"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Bot className="w-3 h-3 text-primary-foreground" />
                </div>
              </div>
              <h3 className="font-bold text-lg gradient-text">Ajinkya Wagh</h3>
              <p className="text-sm text-muted-foreground">AI Engineer & Agentic Systems Developer</p>
            </div>
          </div>
        )}

        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-primary">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    onClick={() => scrollToSection(item.url)}
                    className="hover:bg-sidebar-accent hover:text-primary transition-colors cursor-pointer"
                  >
                    <item.icon className="w-4 h-4" />
                    {!collapsed && <span>{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* AI Expertise Quick Links */}
        {!collapsed && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-secondary">AI Expertise</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {aiExpertise.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton className="hover:bg-sidebar-accent hover:text-secondary transition-colors">
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Status Indicator */}
        {!collapsed && (
          <div className="mt-auto p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-muted-foreground">Available for AI Projects</span>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}