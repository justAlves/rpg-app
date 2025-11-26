import { AppSidebar } from "@/components/app-sidebar";
import AuthDetector from "@/components/auth-detector";
import * as React from "react";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <AppSidebar />
      {children}
      <AuthDetector />
    </>
  );
}
