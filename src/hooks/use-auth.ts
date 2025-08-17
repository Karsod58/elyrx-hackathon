
'use client';

import { useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';

const DUMMY_LOGIN_ENABLED = process.env.NEXT_PUBLIC_DUMMY_LOGIN === 'true';

const dummyUser: User = {
  uid: 'dev-user-01',
  email: 'test@example.com',
  emailVerified: true,
  displayName: 'Dev User',
  isAnonymous: false,
  photoURL: 'https://i.pravatar.cc/150?u=devuser',
  providerData: [],
  metadata: {},
} as User;


export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const isDummy = DUMMY_LOGIN_ENABLED && !auth.currentUser;

  useEffect(() => {
    const uidLogin = localStorage.getItem('uid-login');
    if (uidLogin) {
      const fetchUser = async () => {
        const userRef = doc(db, 'users', uidLogin);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          setUser(docSnap.data() as User);
        }
        setLoading(false);
        localStorage.removeItem('uid-login');
      }
      fetchUser();
      return;
    }


    if (DUMMY_LOGIN_ENABLED) {
      setUser(dummyUser);
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const requireAuth = useCallback(() => {
      if(!loading && !user) {
          router.push('/auth');
      }
  }, [loading, user, router]);

  return { user, loading, requireAuth, isDummy };
}
