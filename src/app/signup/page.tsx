import { AuthForm } from "@/features/auth/components/AuthForm";

export default function SignUpPage() {
  return (
    <main className="flex min-h-[calc(100vh-7rem)] items-center justify-center px-4 py-8 lg:min-h-screen">
      <AuthForm mode="signup" />
    </main>
  );
}
