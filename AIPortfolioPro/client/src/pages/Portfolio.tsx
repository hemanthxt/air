import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, ExternalLink, Github, Eye, Briefcase } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image?: string;
}

export default function Portfolio() {
  //todo: remove mock functionality
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      title: "E-commerce Dashboard",
      description: "A full-stack web application for managing online store inventory and sales analytics. Built with React, Node.js, and PostgreSQL.",
      technologies: ["React", "Node.js", "PostgreSQL", "Express", "Chart.js"],
      githubUrl: "https://github.com/sarah/ecommerce-dashboard",
      liveUrl: "https://dashboard-demo.com"
    },
    {
      id: "2",
      title: "Task Management App",
      description: "Mobile-responsive task management application with real-time collaboration features and drag-and-drop functionality.",
      technologies: ["Vue.js", "Firebase", "Tailwind CSS", "PWA"],
      githubUrl: "https://github.com/sarah/task-manager",
      liveUrl: "https://taskmanager-demo.com"
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    technologies: "",
    githubUrl: "",
    liveUrl: ""
  });

  const addProject = () => {
    if (!newProject.title || !newProject.description) return;

    const project: Project = {
      id: Date.now().toString(),
      title: newProject.title,
      description: newProject.description,
      technologies: newProject.technologies.split(",").map(tech => tech.trim()).filter(Boolean),
      githubUrl: newProject.githubUrl,
      liveUrl: newProject.liveUrl
    };

    setProjects(prev => [...prev, project]);
    setNewProject({ title: "", description: "", technologies: "", githubUrl: "", liveUrl: "" });
    setShowAddForm(false);
    console.log('Project added:', project);
  };

  const generatePortfolioSite = () => {
    console.log('Generating portfolio website with AI...');
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl font-bold text-foreground">Portfolio Builder</h1>
        <p className="text-muted-foreground">
          Showcase your projects and create a professional portfolio website
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          data-testid="button-add-project"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Project
        </Button>
        <Button
          variant="outline"
          onClick={generatePortfolioSite}
          data-testid="button-generate-portfolio"
        >
          <Eye className="h-4 w-4 mr-2" />
          Preview Portfolio Site
        </Button>
      </div>

      {/* Add Project Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Project</CardTitle>
            <CardDescription>
              Add details about your project to include in your portfolio
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="project-title">Project Title</Label>
                <Input
                  id="project-title"
                  value={newProject.title}
                  onChange={(e) => setNewProject(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="My Awesome Project"
                  data-testid="input-project-title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="technologies">Technologies (comma separated)</Label>
                <Input
                  id="technologies"
                  value={newProject.technologies}
                  onChange={(e) => setNewProject(prev => ({ ...prev, technologies: e.target.value }))}
                  placeholder="React, Node.js, MongoDB"
                  data-testid="input-technologies"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="project-description">Description</Label>
              <Textarea
                id="project-description"
                value={newProject.description}
                onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe your project, its features, and your role..."
                rows={3}
                data-testid="textarea-project-description"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="github-url">GitHub URL (optional)</Label>
                <Input
                  id="github-url"
                  value={newProject.githubUrl}
                  onChange={(e) => setNewProject(prev => ({ ...prev, githubUrl: e.target.value }))}
                  placeholder="https://github.com/username/repo"
                  data-testid="input-github-url"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="live-url">Live Demo URL (optional)</Label>
                <Input
                  id="live-url"
                  value={newProject.liveUrl}
                  onChange={(e) => setNewProject(prev => ({ ...prev, liveUrl: e.target.value }))}
                  placeholder="https://myproject.com"
                  data-testid="input-live-url"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={addProject} data-testid="button-save-project">
                Save Project
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowAddForm(false)}
                data-testid="button-cancel-project"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="hover-elevate" data-testid={`project-card-${project.id}`}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{project.title}</span>
                <div className="flex gap-2">
                  {project.githubUrl && (
                    <Button 
                      size="icon" 
                      variant="ghost"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                      data-testid={`button-github-${project.id}`}
                    >
                      <Github className="h-4 w-4" />
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button 
                      size="icon" 
                      variant="ghost"
                      onClick={() => window.open(project.liveUrl, '_blank')}
                      data-testid={`button-live-${project.id}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        {projects.length === 0 && !showAddForm && (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="text-center text-muted-foreground">
                <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No projects yet</p>
                <p className="text-sm mb-4">Add your first project to start building your portfolio</p>
                <Button onClick={() => setShowAddForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Project
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}