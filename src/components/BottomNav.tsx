"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, Layout, UserCircle, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { name: "Hjem", href: "/dashboard", icon: Home },
  { name: "Sosialt", href: "/social", icon: Heart },
  { name: "Opplegg", href: "/programs", icon: Layout },
  { name: "Venner", href: "/friends", icon: Users },
  { name: "Profil", href: "/profile", icon: UserCircle },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around h-20 bg-white/95 backdrop-blur-lg border-t border-secondary max-w-md mx-auto px-2 pb-safe">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.name}
            href={tab.href}
            className={cn(
              "flex flex-col items-center justify-center flex-1 h-full gap-1 transition-all duration-300",
              isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-primary/70"
            )}
          >
            <tab.icon className={cn("w-6 h-6 transition-transform", isActive ? "fill-primary/10" : "")} />
            <span className="text-[10px] font-medium font-body uppercase tracking-wider">
              {tab.name}
            </span>
            {isActive && (
              <div className="absolute top-0 w-12 h-1 bg-primary rounded-full" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}