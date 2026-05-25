"use client";

import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Users, UserPlus, Sparkles, ChevronRight, Layout } from "lucide-react";

export default function ProgramsPage() {
  return (
    <div className="flex flex-col min-h-screen pb-24 font-body bg-background">
      <div className="p-6">
        <h1 className="text-2xl font-bold font-headline text-foreground mb-1">Ditt Opplegg</h1>
        <p className="text-sm text-muted-foreground">Velg hvordan du vil nå dine mål</p>
      </div>

      <div className="px-6 flex-1">
        <Tabs defaultValue="velg" className="space-y-6">
          <TabsList className="w-full bg-secondary p-1 rounded-2xl grid grid-cols-2">
            <TabsTrigger value="velg" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary font-bold py-2">Start Ny</TabsTrigger>
            <TabsTrigger value="aktive" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary font-bold py-2">Mine Aktive</TabsTrigger>
          </TabsList>

          <TabsContent value="velg" className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <Card className="border-none shadow-xl shadow-primary/5 rounded-3xl overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
              <CardHeader className="bg-gradient-to-r from-primary to-accent text-white">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                  <Plus className="w-6 h-6" />
                </div>
                <CardTitle className="font-headline">Eget Opplegg</CardTitle>
                <CardDescription className="text-white/80">Skreddersy din egen 75-dagers reise.</CardDescription>
              </CardHeader>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="text-[10px] bg-secondary text-primary px-2 py-1 rounded-full font-bold uppercase">Custom</span>
                </div>
                <ChevronRight className="w-5 h-5 text-primary" />
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl shadow-primary/5 rounded-3xl overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
              <CardHeader className="bg-secondary text-primary">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
                  <UserPlus className="w-6 h-6" />
                </div>
                <CardTitle className="font-headline text-primary">Parallell Challenge</CardTitle>
                <CardDescription className="text-primary/60">Gjør det samme som en venn, samtidig!</CardDescription>
              </CardHeader>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded-full font-bold uppercase">Med Venn</span>
                </div>
                <ChevronRight className="w-5 h-5 text-primary" />
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl shadow-primary/5 rounded-3xl overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
              <CardHeader className="bg-white border border-secondary">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-2">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="font-headline text-foreground">Gruppeopplegg</CardTitle>
                <CardDescription className="text-muted-foreground">Lag en gruppe og konkurrer sammen.</CardDescription>
              </CardHeader>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="text-[10px] bg-secondary text-accent px-2 py-1 rounded-full font-bold uppercase">Leaderboard</span>
                  <span className="text-[10px] bg-secondary text-accent px-2 py-1 rounded-full font-bold uppercase">Chat</span>
                </div>
                <ChevronRight className="w-5 h-5 text-accent" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="aktive" className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="p-6 bg-secondary rounded-full">
              <Layout className="w-12 h-12 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Ingen aktive opplegg?</h3>
              <p className="text-sm text-muted-foreground px-10">Start et nytt opplegg for å se fremgangen din her.</p>
            </div>
            <Button className="rounded-xl bg-primary hover:bg-accent text-white px-8">Start nå</Button>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
}