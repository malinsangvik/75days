
"use client";

import { useEffect, useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Sparkles, 
  Calendar, 
  Camera, 
  ChevronRight, 
  Flame, 
  Check,
  Loader2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateMomentumInsight } from "@/ai/flows/generate-momentum-insight";

export default function Dashboard() {
  const [userName, setUserName] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [goals, setGoals] = useState([
    { id: 1, text: "Yoga i 30 minutter", completed: false },
    { id: 2, text: "Drikk 3L vann", completed: false },
    { id: 3, text: "Lese 10 sider", completed: false },
    { id: 4, text: "Ingen alkohol", completed: false },
  ]);
  const [insight, setInsight] = useState<string>("");
  const { toast } = useToast();

  useEffect(() => {
    const savedName = localStorage.getItem("glow_username");
    const savedDate = localStorage.getItem("glow_start_date");
    
    if (savedName) setUserName(savedName);
    if (savedDate) setStartDate(savedDate);
    
    // Last mål fra localStorage hvis de finnes
    const savedGoals = localStorage.getItem("glow_goals");
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
    
    setLoading(false);
  }, []);

  const handleToggleGoal = (id: number) => {
    const newGoals = goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g);
    setGoals(newGoals);
    localStorage.setItem("glow_goals", JSON.stringify(newGoals));
  };

  const calculateDay = () => {
    if (!startDate) return 1;
    const start = new Date(startDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - start.getTime());
    const day = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    return day;
  };

  const getInsight = async () => {
    try {
      const res = await generateMomentumInsight({
        userName: userName || "Deg",
        dailyGoals: goals.map(g => ({ description: g.text, completed: g.completed })),
        currentStreakDay: calculateDay()
      });
      setInsight(res.message);
    } catch (e) {
      console.error(e);
      toast({ title: "Klarte ikke hente AI-innsikt" });
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
    </div>
  );

  const completedCount = goals.filter(g => g.completed).length;
  const progressPercent = goals.length > 0 ? (completedCount / goals.length) * 100 : 0;
  const currentDay = calculateDay();

  return (
    <div className="flex flex-col min-h-screen pb-24 font-body animate-in fade-in duration-500">
      {/* Header */}
      <div className="p-6 space-y-2">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold font-headline text-foreground">Hei, {userName || "Deg"}! ✨</h1>
            <div className="flex items-center text-sm text-muted-foreground font-medium">
              <Calendar className="w-4 h-4 mr-1 text-primary" />
              {new Date().toLocaleDateString('no-NO', { weekday: 'long', day: 'numeric', month: 'long' })}
            </div>
          </div>
          <div className="p-2 bg-primary/10 rounded-full">
            <Flame className="w-6 h-6 text-primary animate-pulse" />
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Main Streak Card */}
        <Card className="border-none bg-gradient-to-br from-primary to-accent text-white shadow-xl shadow-primary/20 rounded-[2rem] overflow-hidden">
          <CardContent className="p-8 space-y-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-white/80 font-bold uppercase tracking-widest text-xs">Aktivt Opplegg</p>
                <h2 className="text-3xl font-bold font-headline">GlowChallenge 75</h2>
              </div>
              <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
                <p className="text-2xl font-bold">Dag {currentDay}</p>
                <p className="text-[10px] font-bold text-center uppercase tracking-tighter text-white/80">av 75</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>Total Fremgang</span>
                <span>{Math.round((currentDay / 75) * 100)}%</span>
              </div>
              <Progress value={(currentDay / 75) * 100} className="h-2 bg-white/20" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white/10 rounded-2xl p-3 border border-white/10 backdrop-blur-sm">
                <p className="text-xs text-white/70">Dagens mål</p>
                <p className="text-xl font-bold">{completedCount}/{goals.length}</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 border border-white/10 backdrop-blur-sm">
                <p className="text-xs text-white/70">Status</p>
                <p className="text-xl font-bold">{progressPercent === 100 ? "Ferdig!" : "I gang"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Insight */}
        {insight ? (
          <div className="p-5 bg-secondary/50 rounded-3xl border border-primary/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 text-primary opacity-20 group-hover:opacity-40 transition-opacity">
              <Sparkles className="w-8 h-8" />
            </div>
            <h4 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> AI Coach Innsikt
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed italic">"{insight}"</p>
          </div>
        ) : (
          <Button variant="outline" onClick={getInsight} className="w-full rounded-2xl py-6 border-dashed border-2 text-primary border-primary/30 bg-primary/5 hover:bg-primary/10">
            <Sparkles className="w-4 h-4 mr-2" /> Få motivasjon fra din AI Coach
          </Button>
        )}

        {/* Goals Checklist */}
        <div className="space-y-4 pb-8">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-headline flex items-center gap-2">
              Dagens Mål
              <span className="text-xs px-2 py-0.5 bg-secondary text-primary rounded-full">
                {goals.length} totalt
              </span>
            </h3>
            <button className="text-primary text-sm font-bold hover:underline flex items-center">
              Rediger <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {goals.map((goal) => (
              <div 
                key={goal.id} 
                onClick={() => handleToggleGoal(goal.id)}
                className={`flex items-center p-4 rounded-2xl border transition-all cursor-pointer ${
                  goal.completed 
                    ? "bg-primary/5 border-primary/20 opacity-80" 
                    : "bg-white border-secondary hover:border-primary/30"
                }`}
              >
                <Checkbox 
                  checked={goal.completed} 
                  className="rounded-full w-6 h-6 border-2 border-primary data-[state=checked]:bg-primary"
                />
                <span className={`ml-3 font-medium text-sm ${goal.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                  {goal.text}
                </span>
                {goal.completed && (
                  <div className="ml-auto">
                    <Check className="w-5 h-5 text-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <Button className="w-full rounded-2xl py-8 bg-primary text-white text-lg font-bold shadow-lg shadow-primary/20 transition-transform active:scale-95">
            <Camera className="w-6 h-6 mr-3" /> 📸 Sjekk inn for i dag
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
