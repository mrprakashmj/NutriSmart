"use client";

import { useUserData } from '@/contexts/user-data-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Scale, Flame, User, VenetianMask, Cake, HeartPulse, Activity } from 'lucide-react';
import { BmiIndicator } from './bmi-indicator';
import { Separator } from './ui/separator';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export function ReportDisplay() {
  const { userData, bmi, calorieNeeds, resetPlan } = useUserData();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    const reportElement = document.getElementById('pdf-content');
    if (!reportElement) return;

    setIsDownloading(true);

    // Temporarily make the diet plan visible for capture if it's separate
    const dietDisplay = document.getElementById('diet-display-for-pdf');
    if (dietDisplay) dietDisplay.style.display = 'block';

    try {
      // We need to render the diet plan within the PDF content area to capture it
      const canvas = await html2canvas(reportElement, {
          scale: 2, // Higher scale for better quality
          useCORS: true,
          logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save('NutriSmart-Report.pdf');

    } catch (error) {
        console.error("Error generating PDF:", error);
    } finally {
        setIsDownloading(false);
        if (dietDisplay) dietDisplay.style.display = 'none'; // Hide it again
    }
  };


  if (!userData || !bmi || !calorieNeeds) {
    return null;
  }

  return (
    <div id="print-section">
      <div id="pdf-content">
        <Card className="w-full max-w-4xl mx-auto shadow-lg mt-8">
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <CardTitle className="text-3xl font-bold">Your Nutrition Report</CardTitle>
                <CardDescription>A summary of your profile and personalized recommendations.</CardDescription>
              </div>
              <Button onClick={handleDownloadPdf} variant="outline" className="no-print" disabled={isDownloading}>
                {isDownloading ? (
                   <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Downloading...</>
                ) : (
                   <><Download className="mr-2 h-4 w-4" /> Download PDF</>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* User Details */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold border-b pb-2">Your Profile</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3"><User className="h-4 w-4 text-muted-foreground" /><span className="font-medium">Name:</span> {userData.name}</div>
                  <div className="flex items-center gap-3"><Cake className="h-4 w-4 text-muted-foreground" /><span className="font-medium">Age:</span> {userData.age}</div>
                  <div className="flex items-center gap-3"><VenetianMask className="h-4 w-4 text-muted-foreground" /><span className="font-medium">Gender:</span> <span className="capitalize">{userData.gender}</span></div>
                  <div className="flex items-center gap-3"><HeartPulse className="h-4 w-4 text-muted-foreground" /><span className="font-medium">Condition:</span> {userData.condition}</div>
                  <div className="flex items-center gap-3"><Activity className="h-4 w-4 text-muted-foreground" /><span className="font-medium">Activity:</span> <span className="capitalize">{userData.activityLevel.replace('_', ' ')}</span></div>
                </div>
              </div>

              {/* Health Metrics */}
              <div className="space-y-6">
                 <div>
                    <h3 className="text-xl font-semibold flex items-center gap-2"><Scale className="h-5 w-5"/> BMI Status</h3>
                    <div className="p-4 rounded-lg bg-secondary/50 mt-2">
                      <BmiIndicator bmi={bmi} />
                    </div>
                 </div>
                 <div>
                    <h3 className="text-xl font-semibold flex items-center gap-2"><Flame className="h-5 w-5"/> Calorie Needs</h3>
                    <div className="p-4 rounded-lg bg-secondary/50 mt-2">
                      <p className="text-center text-4xl font-bold text-primary">{calorieNeeds.toLocaleString()}</p>
                      <p className="text-center text-sm text-muted-foreground">calories per day</p>
                    </div>
                 </div>
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="text-xl font-semibold">Diet Plan Summary</h3>
              <p className="text-muted-foreground mt-2">
                Your detailed diet plan is displayed below. It has been tailored to your specific condition and caloric needs, focusing on nutritious Indian food items.
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center no-print">
              <Button onClick={resetPlan} variant="secondary">Start Over</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
