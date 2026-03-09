import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "neon" | "panel";
}

export function GlassCard({ children, className, variant = "default", ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        variant === "default" && "glass-card",
        variant === "neon" && "glass-card neon-border",
        variant === "panel" && "glass-panel",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
