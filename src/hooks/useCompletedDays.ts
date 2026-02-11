import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export function useCompletedDays(year: number, month: number) {
  const { user } = useAuth();
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  const fetchCompletedDays = useCallback(async () => {
    if (!user) return;

    const startDate = `${year}-${String(month + 1).padStart(2, "0")}-01`;
    const endDate = `${year}-${String(month + 1).padStart(2, "0")}-${new Date(year, month + 1, 0).getDate()}`;

    const { data } = await supabase
      .from("habit_completions")
      .select("completed_date")
      .eq("user_id", user.id)
      .gte("completed_date", startDate)
      .lte("completed_date", endDate);

    if (data) {
      const days = [...new Set(data.map((d) => new Date(d.completed_date + "T00:00:00").getDate()))];
      setCompletedDays(days);
    }
  }, [user, year, month]);

  useEffect(() => {
    fetchCompletedDays();
  }, [fetchCompletedDays]);

  return completedDays;
}
