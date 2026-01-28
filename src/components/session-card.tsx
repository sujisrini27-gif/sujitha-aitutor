import type { Session } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Calendar, Clock, Book } from 'lucide-react';

interface SessionCardProps {
  session: Session;
}

export function SessionCard({ session }: SessionCardProps) {
  const avatar = PlaceHolderImages.find((img) => img.id === session.tutor.avatarUrl);
  const initials = session.tutor.name.split(' ').map((n) => n[0]).join('');

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-center gap-4">
        <Avatar>
          {avatar && <AvatarImage src={avatar.imageUrl} alt={session.tutor.name} />}
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="text-lg">{session.tutor.name}</CardTitle>
          <CardDescription>Your tutor for {session.subject}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 flex-grow">
        <div className="flex items-center text-sm">
          <Book className="w-4 h-4 mr-2 text-muted-foreground" />
          <span className="font-semibold">{session.subject}</span>
        </div>
        <div className="flex items-center text-sm">
          <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
          <span>{format(new Date(session.date), 'EEEE, MMMM d, yyyy')}</span>
        </div>
        <div className="flex items-center text-sm">
          <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
          <span>{session.time} ({session.duration} mins)</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-secondary/50 p-4">
        <Badge
          className={cn(
            session.status === 'upcoming' && 'bg-blue-100 text-blue-800',
            session.status === 'completed' && 'bg-green-100 text-green-800',
            session.status === 'cancelled' && 'bg-red-100 text-red-800'
          )}
          variant="secondary"
        >
          {session.status}
        </Badge>
        {session.status === 'upcoming' && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Reschedule</Button>
          </div>
        )}
        {session.status === 'completed' && (
           <Button variant="outline" size="sm">Leave a Review</Button>
        )}
      </CardFooter>
    </Card>
  );
}
