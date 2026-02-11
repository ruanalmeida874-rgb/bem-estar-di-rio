import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { toast } from "sonner";

export interface Profile {
  name: string;
  avatar_url: string | null;
  created_at: string;
}

export function useProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase
      .from("profiles")
      .select("name, avatar_url, created_at")
      .eq("user_id", user.id)
      .single();
    if (data) setProfile(data as Profile);
  }, [user]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const updateName = async (name: string) => {
    if (!user) return;
    const { error } = await supabase.from("profiles").update({ name }).eq("user_id", user.id);
    if (error) {
      toast.error("Erro ao atualizar nome");
      return;
    }
    toast.success("Nome atualizado!");
    fetchProfile();
  };

  return { profile, updateName };
}
