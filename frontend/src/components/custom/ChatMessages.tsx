import  { useEffect, useRef } from 'react';
import { Copy, ThumbsUp, ThumbsDown,  RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Message } from "@/redux/features/chat/chatSlice"; // Using the interface we created

interface ChatMessagesProps {
  messages: Message[];
  isSending: boolean;
}

const ChatMessages = ({ messages, isSending }: ChatMessagesProps) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isSending]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      {messages.map((m, index) => (
        <div 
          key={index} 
          className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
        >
          <div className="text-xs font-medium mb-1 text-muted-foreground px-1">
            {m.role === 'user' ? 'You' : 'AI'}
          </div>
          
          <div className={`group relative max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm ${
            m.role === 'user' 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-muted text-foreground'
          }`}>
            <p className="text-sm whitespace-pre-wrap leading-relaxed">{m.content}</p>
            
            {/* Action Buttons - Visible on Hover for AI */}
            {m.role === 'model' && (
              <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => copyToClipboard(m.content)}>
                  <Copy className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <ThumbsUp className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <ThumbsDown className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <RefreshCw className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Typing Indicator */}
      {isSending && (
        <div className="flex flex-col items-start animate-in fade-in duration-300">
          <div className="text-xs font-medium mb-1 text-muted-foreground">AI</div>
          <div className="bg-muted rounded-2xl px-4 py-4 shadow-sm flex gap-1">
            <span className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce" />
          </div>
        </div>
      )}
      
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatMessages;