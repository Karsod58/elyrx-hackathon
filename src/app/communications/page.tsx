'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import ChatInterface from "@/components/communications/chat-interface";
import type { ChatMessage, Member } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { doc, getDoc } from 'firebase/firestore';

export default function CommunicationsPage() {
  const { user, loading: authLoading } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [member, setMember] = useState<Member | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCommunicationsData = async (uid: string) => {
      setIsLoading(true);
      try {
        // Fetch member data for the page description
        const memberRef = doc(db, 'members', uid);
        const memberSnap = await getDoc(memberRef);
        if (memberSnap.exists()) {
          setMember(memberSnap.data() as Member);
        }

        // Fetch chat logs for the specific member
        const messagesCollection = collection(db, 'chat_logs');
        const q = query(
          messagesCollection, 
          where('memberId', '==', uid), 
          orderBy('timestamp', 'asc')
        );
        const querySnapshot = await getDocs(q);
        const fetchedMessages = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as ChatMessage));
        setMessages(fetchedMessages);

      } catch (error) {
        console.error("Error fetching communication data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    if (user) {
      fetchCommunicationsData(user.uid);
    } else if (!authLoading) {
      setIsLoading(false);
    }

  }, [user, authLoading]);

  return (
    <div className="flex h-full flex-col">
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Communication Log</CardTitle>
          <CardDescription>
            {member 
              ? `A log of all interactions between ${member.name} and the Elyx team.`
              : 'Loading communication history...'
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[calc(100vh-14rem)]">
          {isLoading ? (
            <div className="space-y-4 p-4">
              <Skeleton className="h-16 w-3/4" />
              <Skeleton className="h-16 w-3/4 ml-auto" />
              <Skeleton className="h-24 w-4/5" />
              <Skeleton className="h-16 w-3/4 ml-auto" />
            </div>
          ) : (
            <ChatInterface messages={messages} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
