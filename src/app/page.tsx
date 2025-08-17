'use client';

import { useEffect, useState } from 'react';
import { doc, getDoc, collection, getDocs, query, orderBy, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth';
import type { Member, HealthEvent, CurrentStatusItem } from '@/lib/types';
import DashboardClient from '@/components/dashboard/dashboard-client';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [member, setMember] = useState<Member | null>(null);
  const [events, setEvents] = useState<HealthEvent[]>([]);
  const [currentStatus, setCurrentStatus] = useState<CurrentStatusItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async (uid: string) => {
      setLoading(true);
      try {
        const memberRef = doc(db, 'members', uid);
        const memberSnap = await getDoc(memberRef);

        if (memberSnap.exists()) {
          const memberData = memberSnap.data() as Member;
          setMember(memberData);
          setCurrentStatus(memberData.currentStatus || []);
        } else {
          console.warn(`No member document found for UID: ${uid}`);
        }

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
        setLoading(false);
    }
  }, [user, authLoading]);
  
  const handleSaveMetrics = async () => {
    if (!user) return;
    try {
        const memberRef = doc(db, 'members', user.uid);
        await updateDoc(memberRef, {
            currentStatus: currentStatus
        });
        toast({
            title: 'Success',
            description: 'Health metrics have been updated.'
        })
    } catch (error) {
        console.error("Error updating metrics:", error);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to update health metrics.'
        })
    }
  };
  
  const handleMetricChange = (index: number, field: keyof CurrentStatusItem, value: string) => {
      const newStatus = [...currentStatus];
      (newStatus[index] as any)[field] = value;
      setCurrentStatus(newStatus);
  }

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
      currentStatus={currentStatus}
      onMetricChange={handleMetricChange}
      onSaveMetrics={handleSaveMetrics}
    />
  );
}
