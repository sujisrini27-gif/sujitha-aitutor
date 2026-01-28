import Image from 'next/image';
import { notFound } from 'next/navigation';
import { tutors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { StarRating } from '@/components/star-rating';
import { CheckCircle, BookOpen, Brain, DollarSign } from 'lucide-react';
import { BookingForm } from '@/components/booking-form';

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = tutors.find((t) => t.id === params.id);

  if (!tutor) {
    notFound();
  }

  const avatar = PlaceHolderImages.find((img) => img.id === tutor.avatarUrl);
  const profileImage = PlaceHolderImages.find((img) => img.id === tutor.imageUrl);
  const initials = tutor.name.split(' ').map((n) => n[0]).join('');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="relative w-full h-48 md:h-64 rounded-lg overflow-hidden mb-[-4rem]">
        {profileImage && (
          <Image
            src={profileImage.imageUrl}
            alt={tutor.name}
            fill
            className="object-cover"
            data-ai-hint={profileImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card className="sticky top-24 shadow-xl">
            <CardContent className="p-6 text-center">
              <Avatar className="h-24 w-24 mx-auto mb-4 border-4 border-background">
                {avatar && <AvatarImage src={avatar.imageUrl} alt={tutor.name} data-ai-hint={avatar.imageHint} />}
                <AvatarFallback className="text-3xl">{initials}</AvatarFallback>
              </Avatar>
              <h1 className="font-headline text-2xl font-bold">{tutor.name}</h1>
              <p className="text-muted-foreground text-sm mb-4">{tutor.headline}</p>
              <div className="flex justify-center items-center gap-2 mb-4">
                <StarRating rating={tutor.rating} />
                <span className="text-muted-foreground text-sm">
                  {tutor.rating.toFixed(1)} ({tutor.reviewCount} reviews)
                </span>
              </div>
              <BookingForm tutor={tutor} />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8 mt-8 lg:mt-0">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">About Me</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 leading-relaxed">{tutor.bio}</p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
             <Card className="p-4">
                <BookOpen className="mx-auto h-8 w-8 text-primary-foreground mb-2"/>
                <h4 className="font-bold">Subjects</h4>
                <p className="text-sm text-muted-foreground">{tutor.subjects.length}</p>
             </Card>
             <Card className="p-4">
                <Brain className="mx-auto h-8 w-8 text-primary-foreground mb-2"/>
                <h4 className="font-bold">Experience</h4>
                <p className="text-sm text-muted-foreground">10+ years</p>
             </Card>
             <Card className="p-4">
                <DollarSign className="mx-auto h-8 w-8 text-primary-foreground mb-2"/>
                <h4 className="font-bold">Rate</h4>
                <p className="text-sm text-muted-foreground">${tutor.pricePerHour}/hr</p>
             </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">Qualifications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {tutor.qualifications.map((q, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">Student Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {tutor.reviews.map((review) => (
                <div key={review.id} className="flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={review.avatarUrl} />
                    <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{review.name}</p>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-muted-foreground text-sm mt-1">{review.comment}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
