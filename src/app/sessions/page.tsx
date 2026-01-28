import { sessions } from '@/lib/data';
import { SessionCard } from '@/components/session-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function SessionsPage() {
  const upcomingSessions = sessions.filter((s) => s.status === 'upcoming');
  const pastSessions = sessions.filter((s) => s.status !== 'upcoming');

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold text-foreground">
          My Sessions
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Manage your upcoming and review your past tutoring sessions.
        </p>
      </header>
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:w-[400px]">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">
          {upcomingSessions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {upcomingSessions.map((session) => (
                <SessionCard key={session.id} session={session} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg mt-6">
              <h3 className="text-xl font-semibold">No Upcoming Sessions</h3>
              <p className="text-muted-foreground mt-2">
                Book a session with a tutor to get started.
              </p>
            </div>
          )}
        </TabsContent>
        <TabsContent value="past">
          {pastSessions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {pastSessions.map((session) => (
                <SessionCard key={session.id} session={session} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg mt-6">
              <h3 className="text-xl font-semibold">No Past Sessions</h3>
              <p className="text-muted-foreground mt-2">
                Your completed sessions will appear here.
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
