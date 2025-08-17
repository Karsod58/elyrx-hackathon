'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs, query, where, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import ChatInterface from "@/components/communications/chat-interface";
import type { ChatMessage, Member } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { doc, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function CommunicationsPage() {
  const { user, loading: authLoading } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [member, setMember] = useState<Member | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchCommunicationsData = async (uid: string) => {
      setIsLoading(true);
      try {
        const memberRef = doc(db, 'members', uid);
        const memberSnap = await getDoc(memberRef);
        if (memberSnap.exists()) {
          setMember(memberSnap.data() as Member);
        }

        const messagesCollection = collection(db, 'chat_logs');
        const q = query(
          messagesCollection, 
          where('memberId', '==', uid), 
          orderBy('timestamp', 'asc')
        );
        const querySnapshot = await getDocs(q);
        const fetchedMessages = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          timestamp: doc.data().timestamp?.toDate().toISOString() ?? new Date().toISOString(),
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

  const handleSendMessage = async (content: string) => {
    if (!user || !member || !content.trim()) return;

    try {
      const newMessage: Omit<ChatMessage, 'id' | 'timestamp'> & { timestamp: any } = {
        content,
        sender: 'Member',
        memberId: user.uid,
        avatarUrl: member.avatarUrl,
        timestamp: serverTimestamp(),
      };
      
      const docRef = await addDoc(collection(db, 'chat_logs'), newMessage);

      // Optimistically update UI
      setMessages(prevMessages => [
        ...prevMessages,
        { 
          ...newMessage, 
          id: docRef.id, 
          timestamp: new Date().toISOString() 
        }
      ]);

    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to send message. Please try again.'
      });
    }
  };


  return (
    <div className="flex h-full flex-col">
      <Card className="flex flex-1 flex-col">
        <CardHeader>
          <CardTitle>Communication Log</CardTitle>
          <CardDescription>
            {member 
              ? `A log of all interactions between ${member.name} and the Elyx team.`
              : 'Loading communication history...'
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col">
          {isLoading ? (
            <div className="space-y-4 p-4">
              <Skeleton className="h-16 w-3/4" />
              <Skeleton className="h-16 w-3/4 ml-auto" />
              <Skeleton className="h-24 w-4/5" />
              <Skeleton className="h-16 w-3/4 ml-auto" />
            </div>
          ) : (
            <ChatInterface messages={messages} onSendMessage={handleSendMessage} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
