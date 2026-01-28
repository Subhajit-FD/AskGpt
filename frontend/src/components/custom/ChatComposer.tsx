import { useRef, useLayoutEffect, type KeyboardEvent } from 'react';
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ChatComposerProps {
  input: string;
  setInput: (value: string) => void;
  onSend: () => void;
  isSending: boolean;
}

const ChatComposer = ({ input, setInput, onSend, isSending }: ChatComposerProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-grow height logic
  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [input]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isSending) onSend();
    }
  };

  return (
    <div className="p-4 bg-background border-t">
      <div className="max-w-3xl mx-auto relative group">
        <div className="relative flex items-end w-full bg-muted/50 rounded-2xl border border-input focus-within:ring-1 focus-within:ring-ring transition-all">
          <Textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message ChatGPT..."
            className="flex-1 min-h-[52px] max-h-[200px] resize-none bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 py-4 px-4 text-sm"
          />
          <div className="p-2">
            <Button 
              size="icon" 
              onClick={onSend}
              disabled={!input.trim() || isSending}
              className="h-8 w-8 rounded-xl transition-all"
            >
              <ArrowUp className={`h-5 w-5 ${isSending ? 'animate-pulse' : ''}`} />
              <span className="sr-only">Send message</span>
            </Button>
          </div>
        </div>
        <p className="text-[10px] text-center mt-2 text-muted-foreground">
          Enter to send • Shift + Enter for new line
        </p>
      </div>
    </div>
  );
};

export default ChatComposer;