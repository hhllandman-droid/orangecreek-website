import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";

export const metadata: Metadata = {
  title: "Orange Creek Capital",
  robots: { index: false, follow: false },
};

export default function UnderConstructionPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-[#0b1020] px-6 text-center">
      <Logo size={48} theme="dark" tagline />
      <p
        className="text-lg text-white/60"
        style={{ fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}
      >
        Binnenkort online
      </p>
    </main>
  );
}
