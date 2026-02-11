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
import AddHabitDialog from "@/components/AddHabitDialog";
import { useHabits } from "@/hooks/useHabits";
import { useMoodEntries } from "@/hooks/useMoodEntries";
import { useProfile } from "@/hooks/useProfile";
import { useAuth } from "@/hooks/useAuth";
import sproutHero from "@/assets/sprout-hero.png";
import { Plus, Loader2 } from "lucide-react";

const greetings = (name?: string) => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";
  return name ? `${greeting}, ${name}!` : `${greeting}!`;
};

const Index = () => {
  const [tab, setTab] = useState<Tab>("home");
  const [showAddHabit, setShowAddHabit] = useState(false);
  const { user } = useAuth();
  const { profile } = useProfile();
  const { habits, loading, toggleHabit, addHabit, deleteHabit, completedToday, totalHabits, bestStreak } = useHabits();
  const { entries: moodEntries, addMood } = useMoodEntries();

  const level = Math.floor(completedToday * 10 / 50) + 1;
  const xp = (completedToday * 10) % 500;
  const xpMax = 500;

  const periods = ["manhã", "tarde", "noite"] as const;
  const periodEmoji = { manhã: "🌅", tarde: "☀️", noite: "🌙" };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md px-4 pt-6">
        {/* Header */}
        <header className="flex items-center gap-3 mb-6">
          <img src={sproutHero} alt="Florescer" className="h-10 w-10 rounded-xl" />
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">{greetings(profile?.name)} 🌱</h1>
            <p className="text-xs text-muted-foreground">Vamos florescer juntos hoje</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
            <span className="text-sm font-bold text-primary">N{level}</span>
          </div>
        </header>

        {/* Tab content */}
        {tab === "home" && (
          <div className="space-y-5 animate-fade-in-up">
            <div className="glass-card rounded-2xl p-5 flex items-center gap-5">
              <ProgressRing completed={completedToday} total={totalHabits} size={100} />
              <div className="flex-1">
                <h2 className="text-base font-bold text-foreground mb-1">Progresso de hoje</h2>
                <p className="text-xs text-muted-foreground mb-2">
                  {totalHabits === 0
                    ? "Adicione seu primeiro hábito! 🌱"
                    : completedToday === totalHabits
                    ? "Incrível! Você completou tudo! 🎉"
                    : `Faltam ${totalHabits - completedToday} hábitos. Você consegue!`}
                </p>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: totalHabits > 0 ? `${(completedToday / totalHabits) * 100}%` : "0%" }}
                  />
                </div>
              </div>
            </div>

            <StatsBar completedToday={completedToday} totalHabits={totalHabits} bestStreak={bestStreak} level={level} />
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
                      <HabitCard key={habit.id} habit={habit} onToggle={toggleHabit} onDelete={deleteHabit} />
                    ))}
                  </div>
                </div>
              );
            })}

            {totalHabits === 0 && (
              <div className="glass-card rounded-2xl p-8 text-center">
                <p className="text-3xl mb-3">🌱</p>
                <p className="text-sm font-semibold text-foreground mb-1">Comece sua jornada!</p>
                <p className="text-xs text-muted-foreground mb-4">Adicione seu primeiro hábito e comece a florescer</p>
                <button
                  onClick={() => setShowAddHabit(true)}
                  className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-all active:scale-95"
                >
                  Criar primeiro hábito
                </button>
              </div>
            )}

            {/* FAB */}
            <button
              onClick={() => setShowAddHabit(true)}
              className="fixed bottom-24 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg text-primary-foreground transition-all active:scale-90"
            >
              <Plus size={24} />
            </button>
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
            <MoodView entries={moodEntries} onSelect={addMood} />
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
      <AddHabitDialog open={showAddHabit} onClose={() => setShowAddHabit(false)} onAdd={addHabit} />
    </div>
  );
};

export default Index;
