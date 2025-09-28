import TemplateSelector from '../TemplateSelector';

export default function TemplateSelectorExample() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <TemplateSelector 
        selectedTemplate="modern"
        onTemplateSelect={(templateId) => console.log('Template selected:', templateId)}
      />
    </div>
  );
}