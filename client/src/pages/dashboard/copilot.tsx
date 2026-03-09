import { useState, useRef, useEffect } from "react";
import { useCopilotQuery } from "@/hooks/use-copilot";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CopilotPage() {
  const [messages, setMessages] = useState<{role: 'user'|'assistant', content: string}[]>([
    { role: 'assistant', content: "Hello. I am the SmartBatch AI Copilot. Ask me to analyze current telemetry or suggest process improvements." }
  ]);
  const [input, setInput] = useState("");
  const queryMutation = useCopilotQuery();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userQuery = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userQuery }]);

    try {
      const res = await queryMutation.mutateAsync({ query: userQuery });
      setMessages(prev => [...prev, { role: 'assistant', content: res.response }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Error communicating with AI core. Please try again." }]);
    }
  };

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-5rem)] flex flex-col space-y-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">AI Copilot</h1>
          <p className="text-muted-foreground mt-1">Natural language interface to your manufacturing data.</p>
        </div>

        <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden relative">
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className={cn("flex gap-4 max-w-[80%]", msg.role === 'user' ? "ml-auto flex-row-reverse" : "")}>
                <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg", msg.role === 'user' ? "bg-primary text-primary-foreground" : "bg-black border border-primary/50 text-primary")}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={cn("p-4 rounded-2xl text-sm leading-relaxed", 
                  msg.role === 'user' 
                    ? "bg-primary/20 text-white border border-primary/20 rounded-tr-sm" 
                    : "bg-black/40 text-foreground border border-white/10 rounded-tl-sm"
                )}>
                  {msg.content}
                </div>
              </div>
            ))}
            {queryMutation.isPending && (
              <div className="flex gap-4 max-w-[80%]">
                 <div className="w-8 h-8 rounded-full bg-black border border-primary/50 text-primary flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 rounded-tl-sm flex items-center gap-2 text-primary">
                  <Loader2 className="w-4 h-4 animate-spin" /> Processing Data...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="p-4 bg-black/40 border-t border-white/5">
            <form onSubmit={handleSend} className="relative flex items-center">
              <input 
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about yield drops, parameter tuning, or anomalies..."
                className="w-full bg-background border border-white/10 rounded-xl pl-4 pr-14 py-4 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground shadow-inner"
              />
              <button 
                type="submit"
                disabled={!input.trim() || queryMutation.isPending}
                className="absolute right-2 p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
