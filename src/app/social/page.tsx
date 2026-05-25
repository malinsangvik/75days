
"use client";

import { useEffect, useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Send, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import { formatDistanceToNow } from "date-fns";
import { nb } from "date-fns/locale";

export default function SocialFeed() {
  const [userName, setUserName] = useState<string>("Deg");
  const [commentText, setCommentText] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const saved = localStorage.getItem("glow_username");
    if (saved) setUserName(saved);
  }, []);

  const mockPosts = [
    {
      id: "1",
      userName: "Amalie Berg",
      userAvatar: "https://picsum.photos/seed/amalie/100/100",
      imageUrl: "https://picsum.photos/seed/yoga1/1080/1920",
      caption: "Fantastisk morgenøkt! Elsker den nye rutinen min. #glowup",
      day: 12,
      likes: 24,
      createdAt: { seconds: Date.now() / 1000 - 3600 },
      comments: [
        { id: "c1", userName: "Silje", text: "Heia deg! 😍", createdAt: { seconds: Date.now() / 1000 - 1800 } }
      ]
    },
    {
      id: "2",
      userName: "Karoline Foss",
      userAvatar: "https://picsum.photos/seed/karoline/100/100",
      imageUrl: "https://picsum.photos/seed/food1/1080/1920",
      caption: "Husk å drikke nok vann jenter! 💦 3 liter i dag.",
      day: 5,
      likes: 18,
      createdAt: { seconds: Date.now() / 1000 - 7200 },
      comments: []
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pb-24 font-body bg-background">
      <div className="p-6 pb-2 sticky top-0 bg-background/80 backdrop-blur-md z-10 flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline text-primary">Sosial Feed</h1>
        <Button variant="ghost" size="icon" className="text-primary">
          <Send className="w-5 h-5" />
        </Button>
      </div>

      <div className="space-y-6 px-4">
        {mockPosts.map((post) => (
          <Card key={post.id} className="border-none shadow-xl shadow-primary/5 rounded-[2rem] overflow-hidden bg-white">
            <CardHeader className="p-4 flex flex-row items-center space-y-0 gap-3">
              <Avatar className="w-10 h-10 border-2 border-primary/20">
                <AvatarImage src={post.userAvatar} />
                <AvatarFallback>{post.userName[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-bold font-headline">{post.userName}</p>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                  {formatDistanceToNow(new Date(post.createdAt.seconds * 1000), { addSuffix: true, locale: nb })}
                </p>
              </div>
              <div className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                Dag {post.day} av 75
              </div>
              <button className="text-muted-foreground">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </CardHeader>
            <CardContent className="p-0 relative aspect-[9/16] bg-secondary">
              <Image 
                src={post.imageUrl} 
                alt="Post photo" 
                fill 
                className="object-cover"
                sizes="100vw"
                data-ai-hint="fitness healthy"
              />
            </CardContent>
            <CardFooter className="p-4 flex flex-col items-start gap-3">
              <div className="flex items-center gap-4 w-full">
                <button className="flex items-center gap-1.5 group">
                  <Heart className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-sm font-bold">{post.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 group">
                  <MessageCircle className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-sm font-bold">{post.comments?.length || 0}</span>
                </button>
                <button className="ml-auto">
                  <Send className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                </button>
              </div>

              <div className="space-y-1">
                <p className="text-sm leading-relaxed">
                  <span className="font-bold mr-2">{post.userName}</span>
                  {post.caption}
                </p>
              </div>

              <div className="flex items-center gap-2 w-full mt-2 pt-2 border-t border-secondary">
                <Avatar className="w-6 h-6">
                  <AvatarImage src={`https://picsum.photos/seed/${userName}/200/200`} />
                  <AvatarFallback>?</AvatarFallback>
                </Avatar>
                <Input 
                  placeholder="Legg til kommentar..." 
                  className="h-8 text-xs border-none bg-secondary/50 rounded-xl"
                  value={commentText[post.id] || ""}
                  onChange={(e) => setCommentText({ ...commentText, [post.id]: e.target.value })}
                />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
