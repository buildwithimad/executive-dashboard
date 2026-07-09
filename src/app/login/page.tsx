import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#F3F4F6] p-4 md:p-8">
      {/* 
        This wrapper mimics the exact spacing, background, 
        and centering behavior of the dashboard layout.
      */}
      <div className="w-full max-w-[420px]">
        <LoginForm />
      </div>
    </main>
  );
}