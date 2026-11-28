"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Loader2 } from "lucide-react";
import { getTokenFromUrl } from "@/lib/auth-token.mjs";

export const dynamic = "force-dynamic";
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, init, completeSocialLogin } = useAuth();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = getTokenFromUrl(window.location.search);

    if (token) {
      void completeSocialLogin(token).finally(() => {
        const url = new URL(window.location.href);
        url.searchParams.delete("token");
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
        setChecking(false);
      });
      return;
    }

    init();
    setChecking(false);
  }, [completeSocialLogin, init]);

  useEffect(() => {
    if (!checking && !isAuthenticated) {
      router.push("/");
    }
  }, [checking, isAuthenticated, router]);

  if (checking) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.16),_transparent_42%)]" />
        <div className="relative flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 shadow-2xl backdrop-blur-md">
          <Loader2 className="h-5 w-5 animate-spin text-[#C9A227]" />
          <span className="text-sm font-medium">Connexion sécurisée</span>
        </div>
      </div>
    );
  }

 if (!isAuthenticated) return null;



    

return (
  <div className="relative flex h-screen overflow-hidden bg-slate-50/50">
    {/* Dégradé discret en fond, option 2 */}
    <div
      className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full opacity-[0.100] blur-3xl"
      style={{ background: "radial-gradient(circle, #2B3A67, transparent 70%)" }}
    />
    <div
      className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full opacity-[0.03] blur-3xl"
      style={{ background: "radial-gradient(circle, #C9A227, transparent 70%)" }}
    />

    <Sidebar />
    <div className="flex h-screen flex-1 flex-col overflow-hidden">
      {/* Bandeau accent, option 3 */}
      <div className="h-1 w-full bg-gradient-to-r from-[#2B3A67] to-[#C9A227]" />
      <Header />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        <div className="mx-auto w-full max-w-7xl">{children}</div>
      </main>
    </div>
  </div>
 );
}