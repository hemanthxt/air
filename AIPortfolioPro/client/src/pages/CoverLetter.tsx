import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Copy, Download } from "lucide-react";

export default function CoverLetter() {
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    jobDescription: "",
    tone: "professional"
  });
  
  const [generatedLetter, setGeneratedLetter] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generateCoverLetter = async () => {
    if (!formData.company || !formData.position) return;
    
    setIsGenerating(true);
    console.log('Generating cover letter for:', formData);
    
    // Simulate AI generation
    setTimeout(() => {
      //todo: remove mock functionality
      setGeneratedLetter(`Dear Hiring Manager,

I am writing to express my strong interest in the ${formData.position} position at ${formData.company}. As a computer science student with hands-on experience in software development, I am excited about the opportunity to contribute to your team.

During my internship at TechStart Inc., I developed user interface components using React and TypeScript, which improved user engagement by 25%. This experience, combined with my academic foundation in computer science, has prepared me well for the challenges of this role.

I am particularly drawn to ${formData.company} because of your commitment to innovation and technology excellence. Your recent projects in web development align perfectly with my skills in JavaScript, React, and modern web technologies.

I would welcome the opportunity to discuss how my technical skills and passion for software development can contribute to ${formData.company}'s continued success. Thank you for considering my application.

Sincerely,
Sarah Johnson`);
      setIsGenerating(false);
    }, 3000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLetter);
    console.log('Cover letter copied to clipboard');
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl font-bold text-foreground">Cover Letter Generator</h1>
        <p className="text-muted-foreground">
          Create personalized cover letters for any job application
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Job Details</CardTitle>
            <CardDescription>
              Provide job information to generate a tailored cover letter
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="company">Company Name</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                placeholder="e.g., Google, Microsoft, Startup Inc."
                data-testid="input-company"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="position">Position Title</Label>
              <Input
                id="position"
                value={formData.position}
                onChange={(e) => setFormData(prev => ({ ...prev, position: e.target.value }))}
                placeholder="e.g., Software Engineer Intern"
                data-testid="input-position"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="job-description">Job Description (Optional)</Label>
              <Textarea
                id="job-description"
                value={formData.jobDescription}
                onChange={(e) => setFormData(prev => ({ ...prev, jobDescription: e.target.value }))}
                placeholder="Paste the job description here to get a more tailored cover letter..."
                rows={4}
                data-testid="textarea-job-description"
              />
            </div>

            <Button
              onClick={generateCoverLetter}
              disabled={!formData.company || !formData.position || isGenerating}
              className="w-full"
              data-testid="button-generate-cover-letter"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2" />
                  Generating Cover Letter...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate Cover Letter
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Generated Letter */}
        <Card>
          <CardHeader>
            <CardTitle>Generated Cover Letter</CardTitle>
            <CardDescription>
              {generatedLetter ? "Your personalized cover letter is ready" : "Generated cover letter will appear here"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {generatedLetter ? (
              <>
                <div className="p-4 bg-muted/50 rounded-lg max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm text-foreground font-sans leading-relaxed">
                    {generatedLetter}
                  </pre>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={copyToClipboard}
                    data-testid="button-copy-cover-letter"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                  <Button
                    onClick={() => console.log('Downloading cover letter...')}
                    data-testid="button-download-cover-letter"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </>
            ) : (
              <div className="h-96 flex items-center justify-center border-2 border-dashed border-border rounded-lg">
                <div className="text-center text-muted-foreground">
                  <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Fill in the job details and click "Generate Cover Letter"</p>
                  <p className="text-sm">to see your personalized cover letter here</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}