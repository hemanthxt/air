import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, FileText, Palette, Sparkles } from "lucide-react";

interface Template {
  id: string;
  name: string;
  description: string;
  preview: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
}

const templates: Template[] = [
  {
    id: "modern",
    name: "Modern Professional",
    description: "Clean, minimalist design perfect for tech and corporate roles",
    preview: "Clean layout with subtle gradients and modern typography",
    icon: FileText,
    features: ["ATS-Friendly", "Clean Layout", "Professional"]
  },
  {
    id: "classic",
    name: "Classic Traditional",
    description: "Timeless format suitable for traditional industries",
    preview: "Traditional black and white format with clear sections",
    icon: FileText,
    features: ["Traditional", "Conservative", "Widely Accepted"]
  },
  {
    id: "creative",
    name: "Creative Portfolio",
    description: "Eye-catching design for creative professionals and designers",
    preview: "Colorful layout with creative elements and visual appeal",
    icon: Palette,
    features: ["Creative", "Visual Appeal", "Portfolio Style"]
  }
];

interface TemplateSelectorProps {
  selectedTemplate?: string;
  onTemplateSelect: (templateId: string) => void;
}

export default function TemplateSelector({ selectedTemplate = "modern", onTemplateSelect }: TemplateSelectorProps) {
  const [selected, setSelected] = useState(selectedTemplate);

  const handleSelect = (templateId: string) => {
    setSelected(templateId);
    onTemplateSelect(templateId);
    console.log('Template selected:', templateId);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Choose Your Resume Template</h2>
        <p className="text-muted-foreground">Select a template that best fits your industry and style preference</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map((template) => {
          const IconComponent = template.icon;
          const isSelected = selected === template.id;
          
          return (
            <Card 
              key={template.id}
              className={`cursor-pointer transition-all duration-200 hover-elevate ${
                isSelected ? 'ring-2 ring-primary border-primary' : ''
              }`}
              onClick={() => handleSelect(template.id)}
              data-testid={`template-${template.id}`}
            >
              <CardHeader className="text-center">
                <div className="mx-auto mb-3 p-3 bg-primary/10 rounded-lg w-fit">
                  <IconComponent className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{template.name}</CardTitle>
                <CardDescription className="text-sm">{template.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-24 bg-muted rounded-md flex items-center justify-center text-xs text-muted-foreground text-center p-2">
                  {template.preview}
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {template.features.map((feature) => (
                    <Badge key={feature} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>

                <Button
                  variant={isSelected ? "default" : "outline"}
                  className="w-full"
                  data-testid={`button-select-${template.id}`}
                >
                  {isSelected ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Selected
                    </>
                  ) : (
                    "Select Template"
                  )}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-center">
        <Button 
          variant="default" 
          size="lg"
          className="px-8"
          data-testid="button-generate-resume"
          onClick={() => console.log('Generate resume with template:', selected)}
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Generate Resume with AI
        </Button>
      </div>
    </div>
  );
}