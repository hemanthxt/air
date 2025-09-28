import ResumeTemplate from '../ResumeTemplate';

export default function ResumeTemplateExample() {
  //todo: remove mock functionality
  const mockData = {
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
      },
      {
        company: "Campus IT Support",
        position: "Student Technician",
        duration: "2023 - Present",
        description: "Provided technical support to students and faculty, troubleshooting hardware and software issues. Maintained computer labs and assisted with network infrastructure."
      }
    ]
  };

  return (
    <div className="p-6">
      <ResumeTemplate data={mockData} template="modern" />
    </div>
  );
}