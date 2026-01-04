"use client";

import type { BmiInfo } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function BmiIndicator({ bmi }: { bmi: BmiInfo }) {
  const categories = [
    { name: 'Underweight', max: 18.4, color: 'bg-chart-4', width: '21%' }, // Blue
    { name: 'Normal', max: 24.9, color: 'bg-chart-3', width: '21.6%' },  // Green
    { name: 'Overweight', max: 29.9, color: 'bg-chart-2', width: '16.7%' }, // Yellow
    { name: 'Obese', max: 40, color: 'bg-chart-1', width: '40.7%' },      // Red
  ];

  const minBmi = 10;
  const maxBmi = 40;
  const position = ((bmi.value - minBmi) / (maxBmi - minBmi)) * 100;

  return (
    <TooltipProvider>
      <div className="w-full">
        <div className="relative mb-2 h-4">
          <div className="h-2 flex rounded-full overflow-hidden mt-1">
            {categories.map((cat) => (
              <Tooltip key={cat.name}>
                <TooltipTrigger asChild>
                  <div style={{ width: cat.width }} className={cn("h-full transition-all", cat.color)} />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{cat.name}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
          <div className="absolute top-0" style={{ left: `${Math.max(0, Math.min(100, position))}%` }}>
            <div className="relative -translate-x-1/2 flex flex-col items-center">
              <span className="text-xs font-bold rounded-full bg-background border px-1.5 py-0.5 shadow">{bmi.value}</span>
              <div className="w-0.5 h-2 bg-foreground/80"></div>
            </div>
          </div>
        </div>
        <p className="text-center mt-3 font-semibold text-lg capitalize">
          Your Status: <span className="font-bold">{bmi.category}</span>
        </p>
      </div>
    </TooltipProvider>
  );
}
