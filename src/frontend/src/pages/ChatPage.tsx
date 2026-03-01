import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAIResponse, starterSuggestions } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Bot, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: string;
}

function getTimestamp() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const initialMessages: ChatMessage[] = [
  {
    id: "init",
    role: "ai",
    content:
      "Hey! I'm your AI assistant. Ask me anything or just chat — I'm here to help! 🤖✨",
    timestamp: getTimestamp(),
  },
];

export function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom whenever messages or typing state changes
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally triggered by messages/isTyping
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  async function sendMessage(content: string) {
    if (!content.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: content.trim(),
      timestamp: getTimestamp(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setShowSuggestions(false);
    setIsTyping(true);

    // Simulate AI thinking delay (1-2.2 seconds)
    const delay = 1000 + Math.random() * 1200;
    await new Promise((resolve) => setTimeout(resolve, delay));

    const responseText = getAIResponse(content);
    const aiMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: "ai",
      content: responseText,
      timestamp: getTimestamp(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, aiMsg]);
  }

  function handleSend() {
    sendMessage(inputValue);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="sticky top-14 z-30 bg-card/90 backdrop-blur-lg border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/80 to-[oklch(0.65_0.25_310)] flex items-center justify-center shadow-glow-sm">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full online-indicator ring-2 ring-card" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-sm">
                AI Assistant
              </span>
              <Sparkles className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="text-xs text-[oklch(0.65_0.22_160)]">
              Always online
            </span>
          </div>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4 space-y-4 chat-messages-bg">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-end gap-2 animate-fade-in">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/80 to-[oklch(0.65_0.25_310)] flex items-center justify-center shrink-0 shadow-glow-sm">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="bg-[oklch(var(--card))] border border-border/80 rounded-2xl rounded-bl-sm px-4 py-3.5 shadow-card">
              <div className="flex items-center gap-1.5 h-4">
                <div className="h-2 w-2 rounded-full bg-primary/60 typing-dot" />
                <div className="h-2 w-2 rounded-full bg-primary/60 typing-dot" />
                <div className="h-2 w-2 rounded-full bg-primary/60 typing-dot" />
              </div>
            </div>
          </div>
        )}

        {/* Starter suggestions */}
        {showSuggestions && messages.length === 1 && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground text-center">
              Suggested questions
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {starterSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  className="px-3.5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium hover:bg-primary/20 transition-colors duration-150"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div
        className="sticky bottom-0 z-20 bg-card/95 backdrop-blur-xl border-t border-border/70 px-4 py-3 shadow-[0_-4px_20px_oklch(0_0_0/0.12)]"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
      >
        <div className="flex items-center gap-2">
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
            className="rounded-full bg-muted/60 border-transparent focus-visible:border-primary h-11 text-sm"
            disabled={isTyping}
          />
          <Button
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            size="icon"
            className="h-11 w-11 rounded-full shrink-0 shadow-glow-sm"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex items-end gap-2 animate-scale-in",
        isUser ? "flex-row-reverse" : "flex-row",
      )}
    >
      {!isUser && (
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/80 to-[oklch(0.65_0.25_310)] flex items-center justify-center shrink-0 shadow-glow-sm">
          <Bot className="h-4 w-4 text-white" />
        </div>
      )}

      <div
        className={cn(
          "max-w-[78%] px-4 py-3 rounded-2xl",
          isUser
            ? "bg-primary text-primary-foreground rounded-br-sm shadow-[0_2px_12px_oklch(0.65_0.25_270/0.3)]"
            : "bg-[oklch(var(--card))] border border-border/80 text-card-foreground rounded-bl-sm shadow-card",
        )}
      >
        <p className="text-sm leading-relaxed">{message.content}</p>
        <p
          className={cn(
            "text-[10px] mt-1.5 font-mono",
            isUser
              ? "text-primary-foreground/55 text-right"
              : "text-muted-foreground/70",
          )}
        >
          {message.timestamp}
        </p>
      </div>
    </div>
  );
}
