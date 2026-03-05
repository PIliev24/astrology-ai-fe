"use client";

import { ChatMessage as ChatMessageType } from "@/hooks/chat/useWebSocketChat";
import { Button } from "@/components/ui/button";
import { User, Stars, Copy, Check, Sparkles, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner";

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    // Extract a shareable excerpt (first 200 chars)
    const excerpt =
      message.content.length > 200 ? message.content.slice(0, 200) + "..." : message.content;

    const shareData = {
      title: "My Aistrology Reading",
      text: `${excerpt}\n\nGet your own AI astrology reading at aistrology.eu`,
      url: "https://aistrology.eu",
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled share or share failed
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(`${excerpt}\n\n— Aistrology (aistrology.eu)`);
      toast.success("Reading copied to clipboard for sharing");
    }
  };

  return (
    <div className={cn("flex gap-3 md:gap-4 group ", isUser ? "flex-row-reverse" : "flex-row")}>
      {/* Avatar */}
      <div
        className={cn(
          "shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
          isUser ? "bg-celestial-violet/20 border border-celestial-violet/30" : "gradient-gold zodiac-glow"
        )}
      >
        {isUser ? (
          <User className="h-5 w-5 text-celestial-violet" />
        ) : (
          <Stars className="h-5 w-5 text-primary-foreground" />
        )}
      </div>

      {/* Message content */}
      <div className={cn("flex flex-col gap-2 max-w-[85%] md:max-w-[75%]", isUser && "items-end")}>
        {/* Message bubble */}
        <div
          className={cn(
            "relative rounded-2xl px-4 md:px-5 py-3 md:py-4",
            isUser ? "chat-bubble-user text-primary-foreground" : "chat-bubble-ai"
          )}
        >
          {/* AI message decoration */}
          {!isUser && <div className="absolute -left-1 top-4 w-2 h-2 rounded-full bg-celestial-gold opacity-60" />}

          {/* Message text */}
          <div className={cn("prose max-w-none", isUser ? "prose-invert" : "prose-slate dark:prose-invert")}>
            <p
              className={cn(
                "text-sm md:text-base leading-relaxed whitespace-pre-wrap m-0",
                isUser ? "text-primary-foreground" : "text-foreground"
              )}
            >
              {message.content}
            </p>
          </div>

          {/* User message glow effect */}
          {isUser && (
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
          )}
        </div>

        {/* Action buttons for AI messages */}
        {!isUser && (
          <div className="flex items-center gap-2 px-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2.5 text-xs text-muted-foreground hover:text-foreground hover:bg-celestial-gold/15 rounded-lg"
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 mr-1.5 text-green-500" />
                  <span className="text-green-500">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 mr-1.5" />
                  Copy
                </>
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2.5 text-xs text-muted-foreground hover:text-foreground hover:bg-celestial-gold/15 rounded-lg"
              onClick={handleShare}
            >
              <Share2 className="h-3.5 w-3.5 mr-1.5" />
              Share
            </Button>

            <div className="hidden md:flex items-center gap-1 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3" />
              <span>AI Response</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
