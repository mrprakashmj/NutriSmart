'use client';
import { Logo } from './logo';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';

export function Header() {
  const { user } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleSignOut = () => {
    signOut(auth);
    router.push('/login');
  };

  const handleSignIn = () => {
    router.push('/login');
  };

  return (
    <header className="py-4 px-6 md:px-8 border-b bg-card no-print">
      <div className="container mx-auto flex justify-between items-center">
        <Logo />
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              Welcome, {user.displayName || user.email}
            </span>
            <Button variant="outline" onClick={handleSignOut}>
              Log Out
            </Button>
          </div>
        ) : (
          <Button onClick={handleSignIn}>Log In</Button>
        )}
      </div>
    </header>
  );
}
