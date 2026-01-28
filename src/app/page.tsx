import { tutors } from '@/lib/data';
import { TutorCard } from '@/components/tutor-card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export default function Home() {
  const subjects = [...new Set(tutors.flatMap((tutor) => tutor.subjects))];

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground mb-4">
          Find Your Perfect Tutor
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Connect with our expert educators to achieve your learning goals.
          Search by subject and availability to get started.
        </p>
      </header>

      <div className="mb-8 p-6 bg-card rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-2">
            <label htmlFor="search-subject" className="block text-sm font-medium text-foreground mb-2">
              What do you want to learn?
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="search-subject"
                placeholder="Search for subjects like 'Calculus' or 'Creative Writing'"
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <label htmlFor="availability" className="block text-sm font-medium text-foreground mb-2">
              Availability
            </label>
            <Select>
              <SelectTrigger id="availability">
                <SelectValue placeholder="Anytime" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="anytime">Anytime</SelectItem>
                <SelectItem value="weekdays">Weekdays</SelectItem>
                <SelectItem value="weekends">Weekends</SelectItem>
                <SelectItem value="evenings">Evenings</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {tutors.map((tutor) => (
          <TutorCard key={tutor.id} tutor={tutor} />
        ))}
      </div>
    </div>
  );
}
