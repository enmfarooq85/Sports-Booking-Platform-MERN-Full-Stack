import { type ReactNode } from "react";
import AuthHero from "@/components/auth/hero";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <section className="min-h-screen bg-black">
      <div className="grid min-h-screen lg:grid-cols-2">
        <AuthHero />
        <div className="flex items-center justify-center bg-white p-6 lg:p-12">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </section>
  );
}
