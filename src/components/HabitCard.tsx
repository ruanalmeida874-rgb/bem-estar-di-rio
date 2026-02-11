import { Check, Trash2 } from "lucide-react";
import { useState } from "react";
import type { Habit } from "@/hooks/useHabits";

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete?: (id: string) => void;
}

const colorMap: Record<string, string> = {
  primary: "bg-primary/10 border-primary/30",
  accent: "bg-accent/20 border-accent/40",
  coral: "bg-coral/20 border-coral/40",
  lavender: "bg-lavender/20 border-lavender/40",
  sky: "bg-sky/20 border-sky/40",
};

const checkColorMap: Record<string, string> = {
  primary: "bg-primary",
  accent: "bg-accent",
  coral: "bg-coral",
  lavender: "bg-lavender",
  sky: "bg-sky",
};

const HabitCard = ({ habit, onToggle, onDelete }: HabitCardProps) => {
  const [showDelete, setShowDelete] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => onToggle(habit.id)}
        onContextMenu={(e) => {
          e.preventDefault();
          setShowDelete(!showDelete);
        }}
        className={`group flex w-full items-center gap-3 rounded-2xl border p-4 transition-all duration-200 active:scale-[0.98] ${
          habit.completed
            ? "bg-primary/5 border-primary/20 opacity-75"
            : colorMap[habit.color] || colorMap.primary
        }`}
      >
        <span className="text-2xl">{habit.icon}</span>
        <div className="flex-1 text-left">
          <p className={`font-semibold text-sm ${habit.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
            {habit.name}
          </p>
          <p className="text-xs text-muted-foreground">
            🔥 {habit.streak} dias seguidos
          </p>
        </div>
        {onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(habit.id);
            }}
            className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors"
          >
            <Trash2 size={14} className="text-muted-foreground hover:text-destructive" />
          </button>
        )}
        <div
          className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all duration-200 ${
            habit.completed
              ? `${checkColorMap[habit.color] || checkColorMap.primary} border-transparent animate-check-bounce`
              : "border-muted-foreground/30"
          }`}
        >
          {habit.completed && <Check size={14} className="text-primary-foreground" strokeWidth={3} />}
        </div>
      </button>
    </div>
  );
};

export default HabitCard;
