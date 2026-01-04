"use client";

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/components/header';
import { UserDataForm } from '@/components/user-data-form';
import { useUserData } from '@/contexts/user-data-context';
import { DietDisplay } from '@/components/diet-display';
import { ReportDisplay } from '@/components/report-display';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero_image');
  const { dietPlan, isLoading } = useUserData();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        {dietPlan ? (
          <div>
            <ReportDisplay />
            <DietDisplay />
          </div>
        ) : (
          <div className="space-y-12">
            <section className="text-center">
              <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden shadow-lg mb-8">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
                  <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                    Welcome to NutriSmart
                  </h1>
                  <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl">
                    Your personalized guide to managing PCOD, PCOS, and Thyroid with smart nutrition.
                  </p>
                </div>
              </div>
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
