'use client';

import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { subjectChat } from '@/ai/flows/subject-chat-flow';
import type { ChatMessage as ChatMessageType } from '@/ai/flows/subject-chat-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Send } from 'lucide-react';
import { ChatMessage } from '@/components/chat-message';

const chatSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

type ChatFormValues = z.infer<typeof chatSchema>;

export default function ChatbotPage() {
  const [history, setHistory] = useState<ChatMessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<ChatFormValues>({
    resolver: zodResolver(chatSchema),
    defaultValues: {
      message: '',
    },
  });

  const getInitialMessage = async () => {
    setIsLoading(true);
    try {
      const response = await subjectChat({ history: [] });
      setHistory([{ role: 'model', content: response.response }]);
    } catch (error) {
      console.error('Initial message failed:', error);
      setHistory([{ role: 'model', content: 'Sorry, I am having trouble starting. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    getInitialMessage();
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [history]);

  async function onSubmit(data: ChatFormValues) {
    const userMessage: ChatMessageType = { role: 'user', content: data.message };
    const newHistory = [...history, userMessage];
    setHistory(newHistory);
    setIsLoading(true);
    form.reset();

    try {
      const response = await subjectChat({ history: newHistory });
      setHistory(prev => [...prev, { role: 'model', content: response.response }]);
    } catch (error) {
      console.error('Chatbot request failed:', error);
      setHistory(prev => [...prev, { role: 'model', content: 'Sorry, something went wrong. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto flex h-[calc(100vh-6rem)] max-h-full flex-col px-4 py-8">
      <header className="mb-4">
        <h1 className="font-headline text-4xl font-bold text-foreground">
          Tutor Chatbot
        </h1>
      </header>
      <Card className="flex flex-1 flex-col">
        <CardHeader>
          <CardTitle>Conversation</CardTitle>
        </CardHeader>
        <CardContent ref={scrollAreaRef} className="flex-1 space-y-4 overflow-y-auto pr-4">
            {history.map((msg, index) => (
                <ChatMessage key={index} role={msg.role} content={msg.content} />
            ))}
            {isLoading && history.length > 0 && (
                <ChatMessage role="model" content="..." />
            )}
             {isLoading && history.length === 0 && (
                <div className="flex justify-center items-center h-full">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            )}
        </CardContent>
        <div className="border-t p-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input
                        placeholder="Type your message..."
                        autoComplete="off"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" size="icon" disabled={isLoading}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </Form>
        </div>
      </Card>
    </div>
  );
}
