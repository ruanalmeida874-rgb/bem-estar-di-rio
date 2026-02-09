import { useState } from "react";
import BottomNav, { Tab } from "@/components/BottomNav";
import HabitCard from "@/components/HabitCard";
import ProgressRing from "@/components/ProgressRing";
import StatsBar from "@/components/StatsBar";
import DailyQuote from "@/components/DailyQuote";
import CalendarView from "@/components/CalendarView";
import RewardsView from "@/components/RewardsView";
import ProfileView from "@/components/ProfileView";
import MoodView from "@/components/MoodView";
import { useAppState } from "@/hooks/useAppState";
import sproutHero from "@/assets/sprout-hero.png";

const greetings = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
};

const Index = () => {
  const [tab, setTab] = useState<Tab>("home");
  const {
    habits,
    toggleHabit,
    emotions,
    addEmotion,
    level,
    xp,
    xpMax,
    completedToday,
    totalHabits,
    bestStreak,
  } = useAppState();

  const periods = ["manhã", "tarde", "noite"] as const;
  const periodEmoji = { manhã: "🌅", tarde: "☀️", noite: "🌙" };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md px-4 pt-6">
        {/* Header */}
        <header className="flex items-center gap-3 mb-6">
          <img src={sproutHero} alt="Florescer" className="h-10 w-10 rounded-xl" />
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">{greetings()}! 🌱</h1>
            <p className="text-xs text-muted-foreground">Vamos florescer juntos hoje</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
            <span className="text-sm font-bold text-primary">N{level}</span>
          </div>
        </header>

        {/* Tab content */}
        {tab === "home" && (
          <div className="space-y-5 animate-fade-in-up">
            {/* Progress */}
            <div className="glass-card rounded-2xl p-5 flex items-center gap-5">
              <ProgressRing completed={completedToday} total={totalHabits} size={100} />
              <div className="flex-1">
                <h2 className="text-base font-bold text-foreground mb-1">Progresso de hoje</h2>
                <p className="text-xs text-muted-foreground mb-2">
                  {completedToday === totalHabits
                    ? "Incrível! Você completou tudo! 🎉"
                    : `Faltam ${totalHabits - completedToday} hábitos. Você consegue!`}
                </p>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${(completedToday / totalHabits) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <StatsBar
              completedToday={completedToday}
              totalHabits={totalHabits}
              bestStreak={bestStreak}
              level={level}
            />

            <DailyQuote />

            {/* Habits by period */}
            {periods.map((period) => {
              const periodHabits = habits.filter((h) => h.period === period);
              if (periodHabits.length === 0) return null;
              return (
                <div key={period}>
                  <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <span>{periodEmoji[period]}</span>
                    {period}
                  </h3>
                  <div className="space-y-2">
                    {periodHabits.map((habit) => (
                      <HabitCard key={habit.id} habit={habit} onToggle={toggleHabit} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "calendar" && (
          <div className="animate-fade-in-up">
            <h2 className="text-lg font-bold text-foreground mb-4">📅 Sua agenda</h2>
            <CalendarView />
          </div>
        )}

        {tab === "mood" && (
          <div className="animate-fade-in-up">
            <h2 className="text-lg font-bold text-foreground mb-4">🫶 Bem-estar</h2>
            <MoodView emotions={emotions} onSelect={addEmotion} />
          </div>
        )}

        {tab === "rewards" && (
          <div className="animate-fade-in-up">
            <h2 className="text-lg font-bold text-foreground mb-4">🏆 Conquistas</h2>
            <RewardsView level={level} xp={xp} xpMax={xpMax} />
          </div>
        )}

        {tab === "profile" && (
          <div className="animate-fade-in-up">
            <h2 className="text-lg font-bold text-foreground mb-4">👤 Perfil</h2>
            <ProfileView />
          </div>
        )}
      </div>

      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
};

export default Index;
