"use client";

import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Search, UserPlus, Check, X, UserMinus, ChevronRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function FriendsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const friends = [
    { id: "1", name: "Amalie Berg", username: "@amalieb", avatar: "https://picsum.photos/seed/amalie/100/100" },
    { id: "2", name: "Karoline Foss", username: "@karofoss", avatar: "https://picsum.photos/seed/karoline/100/100" },
    { id: "3", name: "Silje Olsen", username: "@siljeo", avatar: "https://picsum.photos/seed/silje/100/100" },
  ];

  const requests = [
    { id: "r1", name: "Tine Kristiansen", avatar: "https://picsum.photos/seed/tine/100/100" },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-24 font-body bg-background">
      <div className="p-6 space-y-4">
        <h1 className="text-2xl font-bold font-headline text-foreground">Venner</h1>
        
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Søk etter brukernavn..." 
            className="pl-12 h-12 rounded-2xl border-secondary focus-visible:ring-primary/30"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="px-6 flex-1">
        <Tabs defaultValue="mine" className="space-y-6">
          <TabsList className="w-full bg-secondary p-1 rounded-2xl grid grid-cols-2">
            <TabsTrigger value="mine" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary font-bold py-2">Dine Venner</TabsTrigger>
            <TabsTrigger value="forespersler" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary font-bold py-2 relative">
              Forespørsler
              {requests.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                  {requests.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mine" className="space-y-4 animate-in fade-in">
            {friends.map((friend) => (
              <Card key={friend.id} className="border-none shadow-sm shadow-primary/5 rounded-2xl overflow-hidden hover:bg-secondary/20 transition-colors cursor-pointer group">
                <CardContent className="p-4 flex items-center gap-4">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarImage src={friend.avatar} />
                    <AvatarFallback>{friend.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-bold font-headline">{friend.name}</p>
                    <p className="text-xs text-muted-foreground">{friend.username}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="forespersler" className="space-y-4 animate-in fade-in">
            {requests.length > 0 ? (
              requests.map((req) => (
                <Card key={req.id} className="border-none shadow-md shadow-primary/5 rounded-2xl overflow-hidden bg-white">
                  <CardContent className="p-4 flex items-center gap-4">
                    <Avatar className="w-12 h-12 border-2 border-primary/20">
                      <AvatarImage src={req.avatar} />
                      <AvatarFallback>{req.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-bold font-headline">{req.name}</p>
                      <p className="text-xs text-muted-foreground">Vil bli vennen din</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" className="rounded-full bg-primary hover:bg-accent text-white w-10 h-10">
                        <Check className="w-5 h-5" />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full border-secondary text-muted-foreground w-10 h-10">
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="py-20 text-center text-muted-foreground italic">Ingen forespørsler akkurat nå.</div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
}