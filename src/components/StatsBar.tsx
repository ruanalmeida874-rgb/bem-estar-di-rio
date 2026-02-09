import { Flame, Trophy, Target, Sparkles } from "lucide-react";

interface StatsBarProps {
  completedToday: number;
  totalHabits: number;
  bestStreak: number;
  level: number;
}

const StatsBar = ({ completedToday, totalHabits, bestStreak, level }: StatsBarProps) => {
  const stats = [
    { icon: Target, label: "Hoje", value: `${completedToday}/${totalHabits}`, color: "text-primary" },
    { icon: Flame, label: "Melhor", value: `${bestStreak}d`, color: "text-coral" },
    { icon: Trophy, label: "Nível", value: `${level}`, color: "text-warning" },
    { icon: Sparkles, label: "Feitos", value: `${completedToday * 10}`, color: "text-lavender" },
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {stats.map(({ icon: Icon, label, value, color }) => (
        <div key={label} className="glass-card flex flex-col items-center gap-1 rounded-2xl py-3">
          <Icon size={18} className={color} />
          <span className="text-base font-bold text-foreground">{value}</span>
          <span className="text-[10px] text-muted-foreground font-medium">{label}</span>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
