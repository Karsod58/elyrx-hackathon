'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import ChatInterface from "@/components/communications/chat-interface";
import { member } from "@/lib/mock-data";
import type { ChatMessage } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function CommunicationsPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const messagesCollection = collection(db, 'chat_logs');
        const q = query(messagesCollection, orderBy('timestamp', 'asc'));
        const querySnapshot = await getDocs(q);
        const fetchedMessages = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as ChatMessage));
        setMessages(fetchedMessages);
      } catch (error) {
        console.error("Error fetching chat logs:", error);
        // Handle error appropriately, maybe show a toast
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessages();
  }, []);

  return (
    <div className="flex h-full flex-col">
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Communication Log</CardTitle>
          <CardDescription>
            A log of all interactions between {member.name} and the Elyx team.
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