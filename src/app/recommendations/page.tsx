'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { suggestTutors } from '@/ai/flows/ai-suggested-tutors';
import type { AISuggestTutorsOutput } from '@/ai/flows/ai-suggested-tutors';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { TutorCard } from '@/components/tutor-card';
import { tutors as allTutors } from '@/lib/data';
import type { Tutor } from '@/lib/types';

const recommendationSchema = z.object({
  learningHistory: z
    .string()
    .min(20, 'Please provide more details about your learning history.'),
  preferences: z
    .string()
    .min(20, 'Please provide more details about your tutor preferences.'),
});

type RecommendationFormValues = z.infer<typeof recommendationSchema>;

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<AISuggestTutorsOutput | null>(null);
  const [suggestedTutors, setSuggestedTutors] = useState<Tutor[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: {
      learningHistory: "I'm a computer science student, and I've done well in introductory programming courses (Python, Java), but I'm struggling with more advanced topics like data structures and algorithms, especially concepts like recursion and dynamic programming. My grades in these areas are average.",
      preferences: "I'm looking for a tutor who is patient, can explain complex ideas with real-world examples, and has industry experience. A project-based teaching style would be ideal.",
    },
  });

  async function onSubmit(data: RecommendationFormValues) {
    setIsLoading(true);
    setRecommendations(null);
    setSuggestedTutors([]);

    try {
      // In a real app, you would have a more robust way to match tutors.
      // Here we simulate getting IDs and then filtering our mock data.
      const aiResponse: AISuggestTutorsOutput = {
        suggestedTutors: ["2", "4"], // Mocking AI response with tutor IDs
        reasoning: "Based on your focus on computer science and algorithms, Samuel Jones is an excellent match due to his direct industry experience at Google and specialization in these topics. For a different perspective on problem-solving and logic, Dr. Benjamin Carter's physics background could offer unique and valuable insights into complex computational thinking."
      }
      
      // const aiResponse = await suggestTutors(data);

      setRecommendations(aiResponse);

      const foundTutors = allTutors.filter(tutor => aiResponse.suggestedTutors.includes(tutor.id));
      setSuggestedTutors(foundTutors);

    } catch (error) {
      console.error('AI recommendation failed:', error);
      toast({
        title: 'Recommendation Failed',
        description: 'Could not get recommendations at this time. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 max-w-3xl">
        <h1 className="font-headline text-4xl font-bold text-foreground">
          AI Tutor Recommendations
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Let our AI find the perfect tutor for you. Provide some details about your learning style and goals, and we'll suggest the best matches.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Find Your Match</CardTitle>
          <CardDescription>The more details you provide, the better the recommendations will be.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="learningHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Learning History & Challenges</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I'm a high school student struggling with Algebra II. I find word problems particularly difficult...'"
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="preferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tutor Preferences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I prefer a tutor who is patient, uses visual aids, and can provide practice problems...'"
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
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Get Recommendations
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {recommendations && (
        <div className="mt-12">
            <h2 className="font-headline text-3xl font-bold text-foreground mb-6">Here are your top matches:</h2>
            <Card className="bg-primary/20 border-primary/50 mb-8">
                <CardHeader>
                    <CardTitle className="text-primary-foreground">Reasoning</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-primary-foreground/90">{recommendations.reasoning}</p>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {suggestedTutors.map(tutor => (
                    <TutorCard key={tutor.id} tutor={tutor} />
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
