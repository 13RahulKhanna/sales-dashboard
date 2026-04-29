import { ReactNode } from "react";
import ParticleBackground from "@/components/atoms/ParticleBackground";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gray-50 p-8">
      <ParticleBackground />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold text-gray-900">Sales Analytics Dashboard</h1>
          <p className="mt-2 text-sm text-gray-600">
            Internal SaaS-style analytics for yearly sales and profitability trends.
          </p>
        </header>
        {children}
      </div>
    </main>
  );
}