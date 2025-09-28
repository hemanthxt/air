import ProfileForm from "@/components/ProfileForm";

export default function Profile() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl font-bold text-foreground">Your Profile</h1>
        <p className="text-muted-foreground">
          Complete your profile to generate better resumes and cover letters
        </p>
      </div>
      <ProfileForm />
    </div>
  );
}