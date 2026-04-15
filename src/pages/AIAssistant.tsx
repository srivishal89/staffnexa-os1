import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, User, Bot, Paperclip, Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { GoogleGenAI } from "@google/genai";
import { cn } from "../lib/utils";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: "Hello! I'm your Staffnexa AI Assistant. How can I help you with your recruitment process today? You can share Job Descriptions or Resumes for analysis." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "You are a helpful recruitment assistant for Staffnexa. You analyze resumes and job descriptions."
        }
      });

      const response = await chat.sendMessage({ message: userMsg });
      const text = response.text;

      setMessages(prev => [...prev, { role: "assistant", content: text || "I couldn't generate a response." }]);
    } catch (error) {
      console.error("AI Assistant Error:", error);
      setMessages(prev => [...prev, { role: "assistant", content: "I'm sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50/50 dark:bg-slate-950/50">
      <div className="p-4 sm:p-5 border-b border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-xl bg-primary/10 text-primary">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">AI Assistant</h2>
            <p className="text-[10px] text-muted-foreground font-medium">Generative AI for Recruitment & Analysis</p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4 sm:p-6">
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={cn(
                "flex gap-3 sm:gap-4",
                msg.role === "user" ? "flex-row-reverse" : ""
              )}
            >
              <Avatar className={cn(
                "h-7 w-7 sm:h-8 sm:w-8 shrink-0",
                msg.role === "assistant" ? "bg-primary/10 text-primary" : "bg-slate-200 dark:bg-slate-800"
              )}>
                <AvatarFallback className="text-[10px] font-bold">
                  {msg.role === "assistant" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </AvatarFallback>
              </Avatar>
              <div className={cn(
                "p-3 sm:p-4 rounded-2xl max-w-[85%] shadow-sm border",
                msg.role === "user" 
                  ? "bg-primary text-white rounded-tr-none border-primary" 
                  : "bg-white dark:bg-slate-900 rounded-tl-none border-slate-200 dark:border-slate-800"
              )}>
                <p className="text-xs sm:text-sm font-medium leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 sm:gap-4">
              <Avatar className="h-7 w-7 sm:h-8 sm:w-8 bg-primary/10 text-primary shrink-0">
                <AvatarFallback><Bot className="h-4 w-4" /></AvatarFallback>
              </Avatar>
              <div className="bg-white dark:bg-slate-900 p-3 sm:p-4 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-800 shadow-sm">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      <div className="p-4 sm:p-6 border-t border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md shrink-0">
        <form 
          onSubmit={handleSend}
          className="max-w-3xl mx-auto flex items-center gap-2 sm:gap-4 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg"
        >
          <Button type="button" variant="ghost" size="icon" className="rounded-xl h-9 w-9 text-muted-foreground shrink-0">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Input 
            placeholder="Ask anything..." 
            className="border-none bg-transparent focus-visible:ring-0 h-9 text-xs px-0" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <Button 
            type="submit" 
            className="rounded-xl h-9 px-4 shadow-lg shadow-primary/20 text-[10px] font-black uppercase tracking-widest shrink-0"
            disabled={!input.trim() || isLoading}
          >
            {isLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
