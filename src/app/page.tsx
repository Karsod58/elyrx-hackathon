'use client';

import { useEffect, useState } from 'react';
import { doc, getDoc, collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth';
import type { Member, HealthEvent } from '@/lib/types';
import DashboardClient from '@/components/dashboard/dashboard-client';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [member, setMember] = useState<Member | null>(null);
  const [events, setEvents] = useState<HealthEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async (uid: string) => {
      setLoading(true);
      try {
        // Fetch member data
        const memberRef = doc(db, 'members', uid);
        const memberSnap = await getDoc(memberRef);

        if (memberSnap.exists()) {
          setMember(memberSnap.data() as Member);
        } else {
          console.warn(`No member document found for UID: ${uid}`);
          // Optionally, you could create a default member document here
        }

        // Fetch health events sub-collection
        const eventsRef = collection(db, 'members', uid, 'healthEvents');
        const q = query(eventsRef, orderBy('date', 'asc'));
        const eventsSnap = await getDocs(q);
        const fetchedEvents = eventsSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        } as HealthEvent));
        setEvents(fetchedEvents);

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData(user.uid);
    } else if (!authLoading) {
        // Handle case where there's no user and auth is not loading
        setLoading(false);
    }
  }, [user, authLoading]);

  if (loading || authLoading) {
    return (
        <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <Skeleton className="lg:col-span-1 h-[200px]" />
                <div className="lg:col-span-2 grid grid-cols-2 gap-4">
                    <Skeleton className="h-[120px]" />
                    <Skeleton className="h-[120px]" />
                    <Skeleton className="h-[120px]" />
                    <Skeleton className="h-[120px]" />
                </div>
            </div>
            <Skeleton className="h-[150px] w-full" />
            <Skeleton className="h-[450px] w-full" />
        </div>
    );
  }

  if (!member) {
      return (
          <div className="flex items-center justify-center h-full">
              <p>No patient data found. Please set up a member profile in Firestore.</p>
          </div>
      )
  }

  return (
    <DashboardClient
      member={member}
      events={events}
      currentStatus={member.currentStatus || []}
    />
  );
}
