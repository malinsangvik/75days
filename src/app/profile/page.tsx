
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { 
  LogOut, 
  Settings, 
  ChevronRight, 
  Flame, 
  Users, 
  Trophy, 
  Bell, 
  Lock, 
  Edit2
} from "lucide-react";

export default function ProfilePage() {
  const [userName, setUserName] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const savedName = localStorage.getItem("glow_username");
    if (savedName) {
      setUserName(savedName);
    } else {
      router.push("/login");
    }
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("glow_username");
    localStorage.removeItem("glow_start_date");
    localStorage.removeItem("glow_goals");
    router.push("/login");
  };

  if (loading) return null;

  return (
    <div className="flex flex-col min-h-screen pb-24 font-body bg-background">
      {/* Profile Header */}
      <div className="relative pt-12 pb-6 px-6 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <Avatar className="w-28 h-28 border-4 border-white shadow-xl">
              <AvatarImage src={`https://picsum.photos/seed/${userName}/200/200`} />
              <AvatarFallback>{userName?.[0] || "U"}</AvatarFallback>
            </Avatar>
            <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full shadow-lg hover:bg-accent transition-colors">
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
          <div>
            <h1 className="text-2xl font-bold font-headline">{userName}</h1>
            <p className="text-sm text-primary font-bold">@glowstreak_user</p>
          </div>
          <p className="text-sm text-muted-foreground px-10 leading-relaxed italic">
            "Ingen bio lagt til enda. Klikk rediger for å fortelle oss dine mål!"
          </p>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white p-3 rounded-2xl shadow-sm border border-secondary flex flex-col items-center text-center">
            <Flame className="w-5 h-5 text-primary mb-1" />
            <p className="text-lg font-bold font-headline">1</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold">Streak</p>
          </div>
          <div className="bg-white p-3 rounded-2xl shadow-sm border border-secondary flex flex-col items-center text-center">
            <Users className="w-5 h-5 text-primary mb-1" />
            <p className="text-lg font-bold font-headline">0</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold">Venner</p>
          </div>
          <div className="bg-white p-3 rounded-2xl shadow-sm border border-secondary flex flex-col items-center text-center">
            <Trophy className="w-5 h-5 text-primary mb-1" />
            <p className="text-lg font-bold font-headline">0</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold">Fullført</p>
          </div>
        </div>

        {/* Settings Groups */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest ml-1">Instillinger</h3>
          <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
            <CardContent className="p-0">
              <div className="flex items-center justify-between p-4 hover:bg-secondary/20 cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary"><Bell className="w-5 h-5" /></div>
                  <span className="text-sm font-medium">Varslinger</span>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 border-t border-secondary hover:bg-secondary/20 cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary"><Lock className="w-5 h-5" /></div>
                  <span className="text-sm font-medium">Privat Profil</span>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Button 
            onClick={handleLogout}
            variant="ghost" 
            className="w-full h-14 rounded-2xl bg-destructive/5 text-destructive hover:bg-destructive/10 hover:text-destructive font-bold transition-all active:scale-[0.98] mt-4"
          >
            <LogOut className="w-5 h-5 mr-2" /> Start på nytt
          </Button>
          
          <div className="text-center py-4">
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">GlowStreak v1.0.5 (Local Mode)</p>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
