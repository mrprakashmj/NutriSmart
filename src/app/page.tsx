"use client";

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/components/header';
import { UserDataForm } from '@/components/user-data-form';
import { useUserData } from '@/contexts/user-data-context';
import { ReportDisplay } from '@/components/report-display';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero_image');
  const { dietPlan } = useUserData();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        {dietPlan ? (
          <ReportDisplay />
        ) : (
          <div className="space-y-12">
             <section className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight">
                Welcome to NutriSmart, {user.displayName || 'User'}!
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Let's get started. Fill out the form below to generate your personalized nutrition plan.
              </p>
            </section>
            
            <section>
              <UserDataForm />
            </section>
          </div>
        )}
      </main>
      <footer className="text-center py-6 text-sm text-muted-foreground no-print">
        <p>&copy; {new Date().getFullYear()} NutriSmart. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
