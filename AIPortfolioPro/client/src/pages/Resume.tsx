import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TemplateSelector from "@/components/TemplateSelector";
import ResumeTemplate from "@/components/ResumeTemplate";
import { Eye, Download, Sparkles } from "lucide-react";

export default function Resume() {
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [activeTab, setActiveTab] = useState("templates");

  //todo: remove mock functionality
  const mockResumeData = {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA",
    summary: "Passionate computer science student with experience in full-stack development and a strong foundation in modern web technologies. Seeking an internship opportunity to apply technical skills and contribute to innovative projects.",
    skills: ["JavaScript", "React", "Python", "Node.js", "SQL", "Git", "AWS"],
    education: [
      {
        institution: "University of California, Berkeley",
        degree: "Bachelor of Science in Computer Science",
        year: "2025"
      }
    ],
    experience: [
      {
        company: "TechStart Inc.",
        position: "Software Development Intern",
        duration: "Summer 2024",
        description: "Developed user interface components using React and TypeScript, improving user engagement by 25%. Collaborated with senior developers on API integration and database optimization."
      }
    ]
  };

  const generateResume = () => {
    console.log('Generating resume with AI...');
    setActiveTab("preview");
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl font-bold text-foreground">Resume Builder</h1>
        <p className="text-muted-foreground">
          Create professional resumes tailored to your target role
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="templates" data-testid="tab-templates">Templates</TabsTrigger>
          <TabsTrigger value="preview" data-testid="tab-preview">Preview</TabsTrigger>
          <TabsTrigger value="download" data-testid="tab-download">Download</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-6">
          <TemplateSelector 
            selectedTemplate={selectedTemplate}
            onTemplateSelect={(templateId) => {
              setSelectedTemplate(templateId);
              generateResume();
            }}
          />
        </TabsContent>

        <TabsContent value="preview" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Resume Preview</h2>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setActiveTab("templates")}>
                Change Template
              </Button>
              <Button onClick={() => setActiveTab("download")} data-testid="button-proceed-download">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <ResumeTemplate 
              data={mockResumeData} 
              template={selectedTemplate as "modern" | "classic" | "creative"}
            />
          </div>
        </TabsContent>

        <TabsContent value="download" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Download Your Resume
              </CardTitle>
              <CardDescription>
                Choose your preferred format and download your resume
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-20 flex-col"
                  data-testid="button-download-pdf"
                  onClick={() => console.log('Downloading PDF...')}
                >
                  <div className="text-2xl mb-1">📄</div>
                  <div className="text-sm">Download as PDF</div>
                  <div className="text-xs text-muted-foreground">Recommended</div>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col"
                  data-testid="button-download-word"
                  onClick={() => console.log('Downloading Word...')}
                >
                  <div className="text-2xl mb-1">📝</div>
                  <div className="text-sm">Download as Word</div>
                  <div className="text-xs text-muted-foreground">Editable format</div>
                </Button>
              </div>
              
              <div className="text-center pt-4">
                <Button 
                  onClick={() => console.log('Optimizing with AI...')}
                  data-testid="button-ai-optimize"
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  Optimize with AI Before Download
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}