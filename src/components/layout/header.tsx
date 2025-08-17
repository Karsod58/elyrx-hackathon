
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import MainSidebar from './main-sidebar';
import { member } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';

const getTitleFromPath = (path: string) => {
  if (path === '/') return 'Dashboard';
  const title = path.split('/')[1];
  return title.charAt(0).toUpperCase() + title.slice(1);
};

export default function Header() {
  const pathname = usePathname();
  const pageTitle = getTitleFromPath(pathname);
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading, isDummy } = useAuth();

  const handleLogout = async () => {
    try {
      if (!isDummy) {
        await signOut(auth);
      }
      toast({ title: 'Logged Out', description: 'You have been successfully logged out.' });
      router.push('/auth');
    } catch (error) {
      console.error("Error signing out:", error);
      toast({ variant: 'destructive', title: "Logout Error", description: 'Failed to log out. Please try again.' });
    }
  };

  const loggedInUser = isDummy ? {
    displayName: 'Dev User',
    photoURL: 'https://i.pravatar.cc/150?u=devuser'
  } : user;

  const getInitials = (name?: string | null) => {
    return name ? name.split(' ').map(n => n[0]).join('') : '';
  }

  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0 md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[240px] p-0">
             <SheetHeader className="p-4 border-b">
                <SheetTitle className="text-left">Navigation Menu</SheetTitle>
             </SheetHeader>
            <MainSidebar isMobile />
          </SheetContent>
        </Sheet>
        <h1 className="text-xl font-semibold">{pageTitle}</h1>
      </div>
      {!loading && loggedInUser && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={loggedInUser.photoURL || undefined} alt={loggedInUser.displayName || 'User'} />
                <AvatarFallback>
                  {getInitials(loggedInUser.displayName)}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => router.push('/settings')}>Settings</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => router.push('/support')}>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </header>
  );
}
