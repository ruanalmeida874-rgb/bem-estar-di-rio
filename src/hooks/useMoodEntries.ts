import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { toast } from "sonner";

export interface MoodEntry {
  id: string;
  emoji: string;
  label: string;
  created_at: string;
}

export function useMoodEntries() {
  const { user } = useAuth();
  const [entries, setEntries] = useState<MoodEntry[]>([]);

  const fetchEntries = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase
      .from("mood_entries")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(30);
    setEntries((data as MoodEntry[]) || []);
  }, [user]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const addMood = async (emoji: string, label: string) => {
    if (!user) return;
    const { error } = await supabase.from("mood_entries").insert({
      user_id: user.id,
      emoji,
      label,
    });
    if (error) {
      toast.error("Erro ao registrar humor");
      return;
    }
    fetchEntries();
  };

  return { entries, addMood };
}
