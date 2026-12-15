import type { Metadata } from "next";
import "@/styles/(auth)/layout.css";

export const metadata: Metadata = {
  title: "downlink - login",
  description: "Download files from direct public URLs easily.",
};

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="auth-layout">
      <div className="frame-layout">{children}</div>
    </main>
  );
}
