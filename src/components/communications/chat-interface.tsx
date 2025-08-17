'use client';

import type { FC} from 'react';
import { useState, useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/lib/types';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Mic, MicOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
}

const ChatInterface: FC<ChatInterfaceProps> = ({ messages, onSendMessage }) => {
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Scroll to bottom when messages change
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);
  
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setInputValue(finalTranscript + interimTranscript);
      };
      
      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        toast({
          variant: 'destructive',
          title: 'Voice Error',
          description: `An error occurred: ${event.error}. Please ensure microphone permissions are granted.`,
        });
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };

    }
  }, [toast]);

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };
  
  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      toast({
        variant: 'destructive',
        title: 'Unsupported',
        description: 'Your browser does not support voice recognition.'
      });
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (error) {
        console.error("Could not start recognition", error);
        toast({
          variant: 'destructive',
          title: 'Voice Error',
          description: 'Could not start voice recognition. Please check permissions.',
        });
      }
    }
  };

  return (
    <div className="flex h-full flex-col">
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="space-y-6 p-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-4',
                message.sender === 'Member' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.sender === 'Elyx Team' && (
                <Avatar className="h-10 w-10 border">
                  <AvatarImage src={message.avatarUrl} />
                  <AvatarFallback>ET</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md rounded-lg p-3',
                  message.sender === 'Member'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                <p className="text-sm">{message.content}</p>
                <p className={cn(
                    'mt-1 text-xs',
                    message.sender === 'Member'
                    ? 'text-primary-foreground/70'
                    : 'text-muted-foreground'
                )}>
                  {format(new Date(message.timestamp), 'MMM d, h:mm a')}
                </p>
              </div>
              {message.sender === 'Member' && (
                <Avatar className="h-10 w-10 border">
                  <AvatarImage src={message.avatarUrl} />
                  <AvatarFallback>AJ</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="border-t bg-background px-4 py-3">
        <div className="relative flex items-center gap-2">
          <Input
            placeholder="Type your message..."
            className="pr-20"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button 
            variant={isRecording ? 'destructive' : 'ghost'} 
            size="icon" 
            className="absolute right-[52px]"
            onClick={handleVoiceInput}
          >
            {isRecording ? <MicOff /> : <Mic />}
          </Button>
          <Button type="submit" size="icon" className="absolute right-1" onClick={handleSend}>
            <Send />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
