'use client';

import type { FC } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/lib/types';
import { format } from 'date-fns';

interface ChatInterfaceProps {
  messages: ChatMessage[];
}

const ChatInterface: FC<ChatInterfaceProps> = ({ messages }) => {
  return (
    <ScrollArea className="h-full">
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
  );
};

export default ChatInterface;
