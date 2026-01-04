"use client";

import { useUserData } from '@/contexts/user-data-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sunrise, Sun, Sunset, Cookie, Ban } from 'lucide-react';
import React from 'react';

const mealIcons: { [key: string]: React.ReactNode } = {
  'breakfast': <Sunrise className="h-6 w-6 text-primary" />,
  'lunch': <Sun className="h-6 w-6 text-primary" />,
  'dinner': <Sunset className="h-6 w-6 text-primary" />,
  'snack': <Cookie className="h-6 w-6 text-primary" />,
};

function parseAndDisplayPlan(plan: string) {
  const mealBlocks = plan.split(/\n(?=\*\*)/).filter(block => block.trim() !== '');

  return mealBlocks.map((block, index) => {
    const lines = block.split('\n');
    const titleLine = lines.shift() || '';
    const titleMatch = titleLine.match(/\*\*(.*?):\*\*/);
    const title = titleMatch ? titleMatch[1] : titleLine;
    const lowerCaseTitle = title.toLowerCase();

    let icon = null;
    for (const key in mealIcons) {
      if (lowerCaseTitle.includes(key)) {
        icon = mealIcons[key];
        break;
      }
    }
    
    return (
      <div key={index} className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          {icon}
          <h3 className="text-xl font-bold">{title}</h3>
        </div>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground pl-4">
          {lines.map((item, itemIndex) => 
            item.trim() && <li key={itemIndex}>{item.replace(/^- /, '')}</li>
          )}
        </ul>
      </div>
    );
  });
}

export function DietDisplay() {
  const { dietPlan } = useUserData();

  if (!dietPlan) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-8">
      <Card className="lg:col-span-3 shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Your Personalized Diet Plan</CardTitle>
        </CardHeader>
        <CardContent>
          {parseAndDisplayPlan(dietPlan.dietPlan)}
        </CardContent>
      </Card>
      
      <Card className="lg:col-span-2 shadow-lg h-fit">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Ban className="h-8 w-8 text-destructive" />
            <CardTitle className="text-3xl font-bold">Foods to Avoid</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-line text-muted-foreground">{dietPlan.foodsToAvoid}</p>
        </CardContent>
      </Card>
    </div>
  );
}
