import { User, FileText, Mail, Briefcase, Download, Sparkles } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useLocation } from "wouter";

const menuItems = [
  {
    title: "Profile",
    url: "/profile",
    icon: User,
    description: "Your personal information"
  },
  {
    title: "Resume Builder",
    url: "/resume",
    icon: FileText,
    description: "Create professional resumes"
  },
  {
    title: "Cover Letter",
    url: "/cover-letter",
    icon: Mail,
    description: "Generate tailored cover letters"
  },
  {
    title: "Portfolio",
    url: "/portfolio",
    icon: Briefcase,
    description: "Showcase your projects"
  },
  {
    title: "AI Assistant",
    url: "/ai-assistant",
    icon: Sparkles,
    description: "Get AI-powered suggestions"
  },
  {
    title: "Export & Download",
    url: "/export",
    icon: Download,
    description: "Download your documents"
  },
];

export default function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sm font-semibold text-sidebar-primary">
            AI Resume Builder
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    isActive={location === item.url}
                    data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <a href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}