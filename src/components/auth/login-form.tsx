
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  User,
} from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc, getDoc } from "firebase/firestore"; 
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        width="24px"
        height="24px"
      >
        <path
          fill="#FFC107"
          d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
        />
        <path
          fill="#FF3D00"
          d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
        />
        <path
          fill="#4CAF50"
          d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
        />
        <path
          fill="#1976D2"
          d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.902,35.636,44,29.59,44,24C44,22.659,43.862,21.35,43.611,20.083z"
        />
      </svg>
    );
  }

export default function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState(process.env.NEXT_PUBLIC_DUMMY_LOGIN === 'true' ? 'test@example.com' : '');
  const [password, setPassword] = useState(process.env.NEXT_PUBLIC_DUMMY_LOGIN === 'true' ? 'password123' : '');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleUserDocument = async (user: User) => {
    const userRef = doc(db, 'users', user.uid);
    const docSnap = await getDoc(userRef);

    if (!docSnap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: new Date()
      });
    }
  }

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      await handleUserDocument(result.user);
      router.push('/');
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: "Error", description: 'Failed to sign in with Google' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    if (email === 'b43o3KOIuWbpuK7UJ4ag4elTzS33') {
        // This is a developer-only backdoor for a specific UID.
        // It's not secure for production use.
        // We simulate a login by just redirecting. The useAuth hook will handle the user state.
        // We need to set something to indicate a UID login. A simple way is to use localStorage.
        localStorage.setItem('uid-login', email);
        router.push('/');
        return;
    }


    try {
      if (isSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await handleUserDocument(userCredential.user);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      router.push('/');
    } catch (error) {
        const firebaseError = error as {code: string, message: string};
        let friendlyMessage = "An unexpected error occurred. Please try again.";
        if (firebaseError.code) {
          switch (firebaseError.code) {
            case 'auth/invalid-credential':
            case 'auth/wrong-password':
            case 'auth/user-not-found': // user-not-found is deprecated but good to have
              friendlyMessage = "Incorrect email or password. Please try again.";
              break;
            case 'auth/email-already-in-use':
              friendlyMessage = "This email is already in use. Please sign in or use a different email.";
              break;
            case 'auth/weak-password':
              friendlyMessage = "The password is too weak. Please choose a stronger password.";
              break;
            default:
              friendlyMessage = firebaseError.message;
          }
        }
        
        console.error("Firebase Auth Error:", error);
        toast({ variant: 'destructive', title: "Authentication Error", description: friendlyMessage });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card className="mx-auto max-w-sm">
      <form onSubmit={handleEmailAuth}>
        <CardHeader>
          <CardTitle className="text-2xl">{isSignUp ? 'Create an account' : 'Sign In'}</CardTitle>
          <CardDescription>
            {isSignUp ? 'Enter your details to create an account' : 'Enter your credentials to access your account'}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button variant="outline" type="button" onClick={handleGoogleSignIn} disabled={isLoading}>
              <GoogleIcon className="mr-2" />
              Sign in with Google
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email or UID</Label>
            <Input 
              id="email" 
              type="text" 
              placeholder="m@example.com or your UID" 
              required 
              disabled={isLoading} 
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input 
              id="password" 
              type="password" 
              required 
              disabled={isLoading || email === 'b43o3KOIuWbpuK7UJ4ag4elTzS33'}
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col">
          <Button className="w-full" type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isSignUp ? 'Sign up' : 'Sign in'}
          </Button>
          <div className="mt-4 text-center text-sm">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="underline">
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}
