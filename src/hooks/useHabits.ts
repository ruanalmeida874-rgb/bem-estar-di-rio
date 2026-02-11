import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { toast } from "sonner";

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  period: "manhã" | "tarde" | "noite";
  description?: string;
  is_active: boolean;
  completed: boolean;
  streak: number;
}

export function useHabits() {
  const { user } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split("T")[0];

  const fetchHabits = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    // Fetch habits
    const { data: habitsData, error: habitsError } = await supabase
      .from("habits")
      .select("*")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .order("created_at", { ascending: true });

    if (habitsError) {
      console.error("Error fetching habits:", habitsError);
      setLoading(false);
      return;
    }

    // Fetch today's completions
    const { data: completionsData } = await supabase
      .from("habit_completions")
      .select("habit_id")
      .eq("user_id", user.id)
      .eq("completed_date", today);

    const completedIds = new Set((completionsData || []).map((c) => c.habit_id));

    // Calculate streaks for each habit
    const habitsWithStreaks = await Promise.all(
      (habitsData || []).map(async (habit) => {
        const { data: streakData } = await supabase
          .from("habit_completions")
          .select("completed_date")
          .eq("habit_id", habit.id)
          .order("completed_date", { ascending: false })
          .limit(60);

        let streak = 0;
        if (streakData && streakData.length > 0) {
          const dates = streakData.map((d) => d.completed_date);
          const checkDate = new Date();
          // If not completed today, start checking from yesterday
          if (!completedIds.has(habit.id)) {
            checkDate.setDate(checkDate.getDate() - 1);
          }
          for (let i = 0; i < 60; i++) {
            const dateStr = checkDate.toISOString().split("T")[0];
            if (dates.includes(dateStr)) {
              streak++;
              checkDate.setDate(checkDate.getDate() - 1);
            } else {
              break;
            }
          }
        }

        return {
          id: habit.id,
          name: habit.name,
          icon: habit.icon,
          color: habit.color,
          period: habit.period as "manhã" | "tarde" | "noite",
          description: habit.description ?? undefined,
          is_active: habit.is_active,
          completed: completedIds.has(habit.id),
          streak,
        };
      })
    );

    setHabits(habitsWithStreaks);
    setLoading(false);
  }, [user, today]);

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  const toggleHabit = async (habitId: string) => {
    if (!user) return;
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return;

    // Optimistic update
    setHabits((prev) =>
      prev.map((h) =>
        h.id === habitId
          ? { ...h, completed: !h.completed, streak: !h.completed ? h.streak + 1 : Math.max(0, h.streak - 1) }
          : h
      )
    );

    if (!habit.completed) {
      const { error } = await supabase.from("habit_completions").insert({
        user_id: user.id,
        habit_id: habitId,
        completed_date: today,
      });
      if (error) {
        fetchHabits();
        toast.error("Erro ao registrar hábito");
      }
    } else {
      const { error } = await supabase
        .from("habit_completions")
        .delete()
        .eq("habit_id", habitId)
        .eq("completed_date", today)
        .eq("user_id", user.id);
      if (error) {
        fetchHabits();
        toast.error("Erro ao desmarcar hábito");
      }
    }
  };

  const addHabit = async (data: { name: string; icon: string; color: string; period: string }) => {
    if (!user) return;
    const { error } = await supabase.from("habits").insert({
      user_id: user.id,
      name: data.name,
      icon: data.icon,
      color: data.color,
      period: data.period,
    });
    if (error) {
      toast.error("Erro ao criar hábito");
      return;
    }
    toast.success("Hábito criado! 🌱");
    fetchHabits();
  };

  const deleteHabit = async (habitId: string) => {
    if (!user) return;
    const { error } = await supabase.from("habits").delete().eq("id", habitId).eq("user_id", user.id);
    if (error) {
      toast.error("Erro ao excluir hábito");
      return;
    }
    toast.success("Hábito excluído");
    fetchHabits();
  };

  const updateHabit = async (habitId: string, data: { name?: string; icon?: string; color?: string; period?: string }) => {
    if (!user) return;
    const { error } = await supabase.from("habits").update(data).eq("id", habitId).eq("user_id", user.id);
    if (error) {
      toast.error("Erro ao atualizar hábito");
      return;
    }
    toast.success("Hábito atualizado!");
    fetchHabits();
  };

  const completedToday = habits.filter((h) => h.completed).length;
  const totalHabits = habits.length;
  const bestStreak = habits.length > 0 ? Math.max(...habits.map((h) => h.streak)) : 0;

  return {
    habits,
    loading,
    toggleHabit,
    addHabit,
    deleteHabit,
    updateHabit,
    completedToday,
    totalHabits,
    bestStreak,
    refetch: fetchHabits,
  };
}
