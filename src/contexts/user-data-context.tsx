"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { UserData, BmiInfo, DietPlan } from "@/lib/types";
import { calculateBmi, calculateDailyCalories } from "@/lib/utils";
import { getDietPlanAction } from "@/app/actions";
import { useFirestore, useUser } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { v4 as uuidv4 } from 'uuid';


interface UserDataContextType {
  userData: UserData | null;
  bmi: BmiInfo | null;
  calorieNeeds: number | null;
  dietPlan: DietPlan | null;
  isLoading: boolean;
  error: string | null;
  generatePlan: (data: UserData) => Promise<void>;
  resetPlan: () => void;
}

const UserDataContext = createContext<UserDataContextType | undefined>(undefined);

export function UserDataProvider({ children }: { children: ReactNode }) {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [bmi, setBmi] = useState<BmiInfo | null>(null);
  const [calorieNeeds, setCalorieNeeds] = useState<number | null>(null);
  const [dietPlan, setDietPlan] = useState<DietPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useUser();
  const firestore = useFirestore();

  const generatePlan = useCallback(async (data: UserData) => {
    setIsLoading(true);
    setError(null);
    setDietPlan(null);

    try {
      setUserData(data);

      const bmiInfo = calculateBmi(data.weight, data.height);
      setBmi(bmiInfo);

      const calories = calculateDailyCalories(data);
      setCalorieNeeds(calories);

      const planInput = {
        condition: data.condition,
        bmiCategory: bmiInfo.category,
        dailyCalorieRequirement: calories,
      };

      const result = await getDietPlanAction(planInput);
      setDietPlan(result);
      
      if (user && firestore) {
        const dietPlanId = uuidv4();
        const dietPlanRef = doc(firestore, `users/${user.uid}/dietPlan`, dietPlanId);
        const dietPlanForDb = { ...result, id: dietPlanId };
        await setDoc(dietPlanRef, dietPlanForDb).catch(e => console.error(e));
        
        const userDocRef = doc(firestore, "users", user.uid);
        await setDoc(userDocRef, { recommendedDietPlanId: dietPlanId }, { merge: true }).catch(e => console.error(e));

      }
      
      window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (e: any) {
      setError(e.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [user, firestore]);
  
  const resetPlan = useCallback(() => {
    setUserData(null);
    setBmi(null);
    setCalorieNeeds(null);
    setDietPlan(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <UserDataContext.Provider value={{ userData, bmi, calorieNeeds, dietPlan, isLoading, error, generatePlan, resetPlan }}>
      {children}
    </UserDataContext.Provider>
  );
}

export function useUserData() {
  const context = useContext(UserDataContext);
  if (context === undefined) {
    throw new Error("useUserData must be used within a UserDataProvider");
  }
  return context;
}
