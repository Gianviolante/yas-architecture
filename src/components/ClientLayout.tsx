"use client";

import { MotionConfig } from "framer-motion";
import CustomCursor from "@/components/ui/CustomCursor";
import PageTransition from "@/components/ui/PageTransition";
import CookieBanner from "@/components/CookieBanner";

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <PageTransition>{children}</PageTransition>
      <CookieBanner />
    </MotionConfig>
  );
}
