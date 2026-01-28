import Link from 'next/link';
import Image from 'next/image';
import type { Tutor } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StarRating } from '@/components/star-rating';
import { ArrowRight } from 'lucide-react';

interface TutorCardProps {
  tutor: Tutor;
}

export function TutorCard({ tutor }: TutorCardProps) {
  const avatar = PlaceHolderImages.find((img) => img.id === tutor.avatarUrl);
  const initials = tutor.name.split(' ').map((n) => n[0]).join('');

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="flex-row items-center gap-4 p-4">
        <Avatar className="h-12 w-12">
          {avatar && <AvatarImage src={avatar.imageUrl} alt={tutor.name} data-ai-hint={avatar.imageHint} />}
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-bold text-lg">{tutor.name}</h3>
          <div className="flex items-center gap-2 text-sm">
            <StarRating rating={tutor.rating} />
            <span className="text-muted-foreground">({tutor.reviewCount})</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 flex-grow">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {tutor.headline}
        </p>
        <div className="flex flex-wrap gap-2">
          {tutor.subjects.slice(0, 3).map((subject) => (
            <Badge key={subject} variant="secondary">
              {subject}
            </Badge>
          ))}
          {tutor.subjects.length > 3 && (
            <Badge variant="secondary">+{tutor.subjects.length - 3}</Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-secondary/50">
        <Button asChild className="w-full" variant="ghost">
          <Link href={`/tutors/${tutor.id}`}>
            View Profile
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
