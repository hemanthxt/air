import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Send, Lightbulb, Target, Zap } from "lucide-react";

interface Suggestion {
  id: string;
  type: "skill" | "experience" | "summary" | "achievement";
  title: string;
  content: string;
  category: string;
}

const mockSuggestions: Suggestion[] = [
  {
    id: "1",
    type: "summary",
    title: "Professional Summary Enhancement",
    content: "Consider highlighting your problem-solving abilities and specific technical achievements. Quantify your impact where possible.",
    category: "Profile"
  },
  {
    id: "2",
    type: "skill",
    title: "Trending Skills to Add",
    content: "Based on current job market trends, consider adding: TypeScript, Docker, Kubernetes, or cloud platforms (AWS/Azure).",
    category: "Skills"
  },
  {
    id: "3",
    type: "achievement",
    title: "Achievement Optimization",
    content: "Transform 'Worked on team projects' to 'Collaborated with 5-person team to deliver software features 20% ahead of schedule'.",
    category: "Experience"
  }
];

export default function AIAssistant() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions] = useState<Suggestion[]>(mockSuggestions);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    console.log('Generating AI suggestions for:', prompt);
    
    // Simulate AI processing
    setTimeout(() => {
      setIsGenerating(false);
      setPrompt("");
    }, 2000);
  };

  const applySuggestion = (suggestion: Suggestion) => {
    console.log('Applying suggestion:', suggestion);
  };

  const quickPrompts = [
    "Improve my professional summary",
    "Suggest skills for software engineering",
    "Optimize my work experience descriptions",
    "Create achievement statements"
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Career Assistant
          </CardTitle>
          <CardDescription>
            Get personalized suggestions to improve your resume and increase your chances of landing interviews
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <label htmlFor="ai-prompt" className="text-sm font-medium">
              Ask the AI for help
            </label>
            <Textarea
              id="ai-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., How can I better highlight my programming skills for a software engineering internship?"
              rows={3}
              data-testid="textarea-ai-prompt"
            />
            <div className="flex gap-2">
              <Button 
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                data-testid="button-generate-ai-suggestions"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Get AI Suggestions
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Quick prompts:</p>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((quickPrompt, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setPrompt(quickPrompt)}
                  data-testid={`button-quick-prompt-${index}`}
                  className="text-xs"
                >
                  {quickPrompt}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            AI Suggestions
          </CardTitle>
          <CardDescription>
            Personalized recommendations based on your profile and industry trends
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {suggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="p-4 rounded-lg border border-border hover-elevate"
              data-testid={`suggestion-${suggestion.id}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {suggestion.category}
                  </Badge>
                  {suggestion.type === "skill" && <Target className="h-4 w-4 text-primary" />}
                  {suggestion.type === "achievement" && <Zap className="h-4 w-4 text-primary" />}
                  {suggestion.type === "summary" && <Lightbulb className="h-4 w-4 text-primary" />}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => applySuggestion(suggestion)}
                  data-testid={`button-apply-suggestion-${suggestion.id}`}
                >
                  Apply
                </Button>
              </div>
              <h4 className="font-medium text-foreground mb-1">{suggestion.title}</h4>
              <p className="text-sm text-muted-foreground">{suggestion.content}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}