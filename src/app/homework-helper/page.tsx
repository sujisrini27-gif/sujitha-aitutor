'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { helpWithHomework, HomeworkHelperInputSchema } from '@/ai/flows/homework-helper-flow';
import type { HomeworkHelperOutput } from '@/ai/flows/homework-helper-flow';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

type HomeworkFormValues = z.infer<typeof HomeworkHelperInputSchema>;

export default function HomeworkHelperPage() {
  const [explanation, setExplanation] = useState<HomeworkHelperOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const subjects = [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'History',
    'Literature',
    'Computer Science',
    'Creative Writing',
  ];

  const form = useForm<HomeworkFormValues>({
    resolver: zodResolver(HomeworkHelperInputSchema),
    defaultValues: {
      subject: '',
      question: '',
    },
  });

  async function onSubmit(data: HomeworkFormValues) {
    setIsLoading(true);
    setExplanation(null);

    try {
      const result = await helpWithHomework(data);
      setExplanation(result);
    } catch (error) {
      console.error('Homework helper request failed:', error);
      toast({
        title: 'Something went wrong',
        description: 'Could not get help at this time. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold text-foreground">
          Homework Helper
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Stuck on a tricky question? Describe your problem and let our AI tutor guide you to the solution.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Ask a Question</CardTitle>
          <CardDescription>The more specific your question, the better the guidance will be.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select the relevant subject" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {subjects.map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="question"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Question</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I don't understand how to find the derivative of x^2 * sin(x). Can you explain the product rule?'"
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Thinking...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Help
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
         <Card className="mt-8">
            <CardHeader>
                <CardTitle>Thinking...</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
                <div className="space-y-2 pt-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
            </CardContent>
         </Card>
      )}
      
      {explanation && (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle className="font-headline">Here's a breakdown:</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="whitespace-pre-wrap text-foreground/90">{explanation.explanation}</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
