import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ResumeData {
  name: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  education: Array<{
    institution: string;
    degree: string;
    year: string;
  }>;
  experience: Array<{
    company: string;
    position: string;
    duration: string;
    description: string;
  }>;
}

interface ResumeTemplateProps {
  data: ResumeData;
  template?: "modern" | "classic" | "creative";
}

export default function ResumeTemplate({ data, template = "modern" }: ResumeTemplateProps) {
  const templateStyles = {
    modern: "bg-gradient-to-br from-primary/5 to-accent/5",
    classic: "bg-white",
    creative: "bg-gradient-to-br from-accent/10 to-primary/10"
  };

  return (
    <Card className={`w-full max-w-2xl mx-auto ${templateStyles[template]}`} data-testid="resume-preview">
      <CardContent className="p-8 space-y-6">
        {/* Header */}
        <div className="text-center border-b border-border pb-4">
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="text-name">
            {data.name || "Your Name"}
          </h1>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span data-testid="text-email">{data.email || "email@example.com"}</span>
            <span data-testid="text-phone">{data.phone || "(555) 123-4567"}</span>
            <span data-testid="text-location">{data.location || "Location"}</span>
          </div>
        </div>

        {/* Summary */}
        {data.summary && (
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Professional Summary</h2>
            <p className="text-sm text-muted-foreground leading-relaxed" data-testid="text-summary">
              {data.summary}
            </p>
          </section>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {data.experience.some(exp => exp.company) && (
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Experience</h2>
            <div className="space-y-4">
              {data.experience.filter(exp => exp.company).map((exp, index) => (
                <div key={index} className="border-l-2 border-primary/20 pl-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-medium text-foreground">{exp.position}</h3>
                    <span className="text-xs text-muted-foreground">{exp.duration}</span>
                  </div>
                  <p className="text-sm text-primary font-medium mb-2">{exp.company}</p>
                  {exp.description && (
                    <p className="text-sm text-muted-foreground">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education.some(edu => edu.institution) && (
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Education</h2>
            <div className="space-y-3">
              {data.education.filter(edu => edu.institution).map((edu, index) => (
                <div key={index} className="border-l-2 border-primary/20 pl-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-foreground">{edu.degree}</h3>
                      <p className="text-sm text-primary">{edu.institution}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </CardContent>
    </Card>
  );
}