import { useState } from "react";

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: "primary" | "accent" | "coral" | "lavender" | "sky";
  completed: boolean;
  streak: number;
  period: "manhã" | "tarde" | "noite";
}

export interface EmotionEntry {
  emoji: string;
  label: string;
  date: string;
}

const defaultHabits: Habit[] = [
  { id: "1", name: "Beber água", icon: "💧", color: "sky", completed: false, streak: 12, period: "manhã" },
  { id: "2", name: "Meditar 10min", icon: "🧘", color: "lavender", completed: false, streak: 5, period: "manhã" },
  { id: "3", name: "Exercício físico", icon: "🏃", color: "coral", completed: false, streak: 8, period: "tarde" },
  { id: "4", name: "Ler 20 páginas", icon: "📖", color: "primary", completed: false, streak: 3, period: "noite" },
  { id: "5", name: "Sem tela antes de dormir", icon: "📵", color: "accent", completed: false, streak: 2, period: "noite" },
  { id: "6", name: "Alongamento", icon: "🤸", color: "primary", completed: false, streak: 7, period: "manhã" },
];

export function useAppState() {
  const [habits, setHabits] = useState<Habit[]>(defaultHabits);
  const [emotions, setEmotions] = useState<EmotionEntry[]>([]);
  const [userName] = useState("Você");
  const [level] = useState(4);
  const [xp] = useState(340);
  const [xpMax] = useState(500);

  const toggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, completed: !h.completed, streak: !h.completed ? h.streak + 1 : h.streak - 1 }
          : h
      )
    );
  };

  const addEmotion = (emoji: string, label: string) => {
    setEmotions((prev) => [
      { emoji, label, date: new Date().toISOString() },
      ...prev,
    ]);
  };

  const completedToday = habits.filter((h) => h.completed).length;
  const totalHabits = habits.length;
  const bestStreak = Math.max(...habits.map((h) => h.streak));

  return {
    habits,
    toggleHabit,
    emotions,
    addEmotion,
    userName,
    level,
    xp,
    xpMax,
    completedToday,
    totalHabits,
    bestStreak,
  };
}
