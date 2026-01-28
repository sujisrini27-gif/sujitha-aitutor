'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || isProfileLoading || !user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-24 w-24 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-[250px]" />
            <Skeleton className="h-6 w-[200px]" />
          </div>
        </div>
      </div>
    );
  }

  const userDisplayName = user.displayName || userProfile?.firstName || 'User';
  const userInitials = userDisplayName?.charAt(0).toUpperCase();

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 flex items-center gap-6">
        <Avatar className="h-24 w-24">
          <AvatarImage src={user.photoURL || `https://avatar.vercel.sh/${user.uid}.png`} alt={userDisplayName} />
          <AvatarFallback className="text-4xl">{userInitials}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="font-headline text-4xl font-bold text-foreground">
            {user.displayName}
          </h1>
          <p className="text-lg text-muted-foreground">{user.email}</p>
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
        </CardHeader>
        <CardContent>
          {userProfile ? (
            <div className="space-y-4">
              <p><strong>First Name:</strong> {userProfile.firstName}</p>
              <p><strong>Last Name:</strong> {userProfile.lastName}</p>
              <p><strong>Email:</strong> {userProfile.email}</p>
              <p><strong>Role:</strong> {userProfile.role}</p>
            </div>
          ) : (
            <p>Loading profile information...</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
