'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Tutor } from '@/lib/types';
import { useUser } from '@/firebase';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Sparkles, Loader2 } from 'lucide-react';
import { generateSessionRequest } from '@/ai/flows/prompt-assist-booking';
import { useRouter } from 'next/navigation';

const bookingFormSchema = z.object({
  subject: z.string({ required_error: 'Please select a subject.' }),
  date: z.date({ required_error: 'A date for the session is required.' }),
  learningGoals: z.string().min(10, 'Please describe your learning goals (min. 10 characters).'),
  message: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export function BookingForm({ tutor }: { tutor: Tutor }) {
  const [open, setOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
  });

  const handleTriggerClick = () => {
    if (!user) {
      router.push('/login');
    } else {
      setOpen(true);
    }
  };

  const handleAiAssist = async () => {
    const { learningGoals, subject } = form.getValues();
    if (!learningGoals || !subject) {
      toast({
        title: 'Missing Information',
        description: 'Please select a subject and describe your learning goals before using AI Assist.',
        variant: 'destructive',
      });
      return;
    }
    setIsGenerating(true);
    try {
      const result = await generateSessionRequest({
        studentName: user?.displayName || 'A student',
        tutorName: tutor.name,
        subject,
        learningGoals,
      });
      form.setValue('message', result.sessionRequestMessage);
    } catch (error) {
      console.error('AI generation failed:', error);
      toast({
        title: 'AI Assist Failed',
        description: 'Could not generate a message. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const onSubmit = (data: BookingFormValues) => {
    if (!user) {
      toast({ title: "You must be logged in to book a session.", variant: "destructive" });
      router.push('/login');
      return;
    }
    console.log({ ...data, studentId: user.uid });
    toast({
      title: 'Booking Request Sent!',
      description: `Your request to book a session with ${tutor.name} has been sent.`,
    });
    setOpen(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button onClick={handleTriggerClick} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Book a Session</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className='font-headline'>Book a Session with {tutor.name}</DialogTitle>
          <DialogDescription>
            Complete the form below to request a tutoring session.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {tutor.subjects.map((s) => (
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
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date() || date < new Date('1900-01-01')}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="learningGoals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Learning Goals</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., 'Help with my calculus homework on derivatives'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center justify-between">
                    <span>Personalized Message (Optional)</span>
                    <Button
                      type="button"
                      onClick={handleAiAssist}
                      variant="ghost"
                      size="sm"
                      className="text-accent-foreground hover:text-accent-foreground -mr-2"
                      disabled={isGenerating || !user}
                    >
                      {isGenerating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4 text-accent-foreground fill-accent" />
                      )}
                      <span className="ml-2">AI Assist</span>
                    </Button>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="A personalized message will be generated for you here..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" className="w-full sm:w-auto" disabled={!user}>Send Request</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
