'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Bot, User } from 'lucide-react';

export type ChatMessageProps = {
  role: 'user' | 'model';
  content: string;
};

export function ChatMessage({ role, content }: ChatMessageProps) {
  return (
    <div
      className={cn(
        'flex items-start gap-4',
        role === 'user' ? 'justify-end' : ''
      )}
    >
      {role === 'model' && (
        <Avatar className="h-9 w-9 border border-border">
          <AvatarFallback>
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-[75%] rounded-lg p-3 text-sm',
          role === 'user'
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted'
        )}
      >
        {content}
      </div>
      {role === 'user' && (
        <Avatar className="h-9 w-9 border border-border">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
