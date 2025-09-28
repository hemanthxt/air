import AIAssistant from "@/components/AIAssistant";

export default function AIAssistantPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl font-bold text-foreground">AI Career Assistant</h1>
        <p className="text-muted-foreground">
          Get personalized suggestions and optimization tips for your career documents
        </p>
      </div>
      <AIAssistant />
    </div>
  );
}