import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  Mail, 
  Briefcase, 
  User, 
  Sparkles, 
  Download, 
  TrendingUp,
  CheckCircle,
  Clock,
  ArrowRight
} from "lucide-react";

export default function Dashboard() {
  //todo: remove mock functionality
  const profileCompletion = 75;
  const recentActivity = [
    { action: "Resume updated", time: "2 hours ago", type: "resume" },
    { action: "Cover letter generated", time: "1 day ago", type: "cover-letter" },
    { action: "Profile completed", time: "3 days ago", type: "profile" }
  ];

  const quickActions = [
    {
      title: "Complete Profile",
      description: "Add your skills and experience",
      icon: User,
      href: "/profile",
      completion: 75,
      color: "primary"
    },
    {
      title: "Create Resume",
      description: "Generate your professional resume",
      icon: FileText,
      href: "/resume",
      completion: 0,
      color: "secondary"
    },
    {
      title: "Write Cover Letter",
      description: "AI-powered cover letters",
      icon: Mail,
      href: "/cover-letter",
      completion: 0,
      color: "accent"
    },
    {
      title: "Build Portfolio",
      description: "Showcase your projects",
      icon: Briefcase,
      href: "/portfolio",
      completion: 0,
      color: "muted"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground" data-testid="text-welcome">
          Welcome back, Sarah! 👋
        </h1>
        <p className="text-muted-foreground">
          Let's continue building your professional presence
        </p>
      </div>

      {/* Profile Completion */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Profile Completion
          </CardTitle>
          <CardDescription>
            Complete your profile to unlock more AI features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium" data-testid="text-completion-percentage">
                {profileCompletion}%
              </span>
            </div>
            <Progress value={profileCompletion} className="h-2" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Personal info, skills, and education added</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => {
          const IconComponent = action.icon;
          return (
            <Card 
              key={index} 
              className="cursor-pointer hover-elevate transition-all duration-200"
              data-testid={`card-quick-action-${index}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg bg-${action.color}/10`}>
                    <IconComponent className={`h-5 w-5 text-${action.color}`} />
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
                <CardDescription className="text-sm">
                  {action.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {action.completion > 0 ? (
                  <div className="space-y-2">
                    <Progress value={action.completion} className="h-1" />
                    <p className="text-xs text-muted-foreground">
                      {action.completion}% complete
                    </p>
                  </div>
                ) : (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    data-testid={`button-start-${action.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    Get Started
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                  <div className="p-1 rounded bg-primary/10">
                    {activity.type === "resume" && <FileText className="h-3 w-3 text-primary" />}
                    {activity.type === "cover-letter" && <Mail className="h-3 w-3 text-primary" />}
                    {activity.type === "profile" && <User className="h-3 w-3 text-primary" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI-Powered Features
            </CardTitle>
            <CardDescription>
              Unlock the power of AI for your career
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">NEW</Badge>
                <span className="text-sm font-medium">Smart Resume Optimization</span>
              </div>
              <p className="text-xs text-muted-foreground">
                AI analyzes job descriptions and optimizes your resume automatically
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">BETA</Badge>
                <span className="text-sm font-medium">Cover Letter Generator</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Generate personalized cover letters for any job posting
              </p>
            </div>

            <Button 
              variant="outline" 
              size="sm" 
              className="w-full mt-4"
              data-testid="button-explore-ai-features"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Explore AI Features
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}