
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";

export default function LoginPage() {
  const [name, setName] = useState("");
  const router = useRouter();
  const { toast } = useToast();

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast({
        variant: "destructive",
        title: "Mangler navn",
        description: "Vennligst skriv inn et brukernavn for å starte."
      });
      return;
    }

    // Lagre brukernavn lokalt
    localStorage.setItem("glow_username", name.trim());
    localStorage.setItem("glow_start_date", new Date().toISOString());
    
    toast({ 
      title: "Velkommen!", 
      description: `Lykke til med utfordringen, ${name}!` 
    });
    
    router.push("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-6">
      <Card className="w-full max-w-sm shadow-2xl border-primary/20 rounded-[2.5rem] overflow-hidden">
        <div className="h-32 bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <Sparkles className="w-12 h-12 text-white animate-pulse" />
        </div>
        <CardHeader className="text-center space-y-1 pt-8">
          <CardTitle className="text-3xl font-bold font-headline text-primary tracking-tight">GlowStreak</CardTitle>
          <CardDescription className="text-muted-foreground font-medium">
            Start din 75-dagers reise i dag
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-10 px-8">
          <form onSubmit={handleStart} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">
                Hva heter du?
              </label>
              <Input 
                type="text" 
                placeholder="Ditt brukernavn" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-2xl h-14 border-secondary focus:ring-primary/30 text-lg font-medium px-6"
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full rounded-2xl h-16 font-bold text-xl shadow-lg shadow-primary/25 transition-all active:scale-95 bg-primary hover:bg-accent text-white"
            >
              Start Challenge
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
