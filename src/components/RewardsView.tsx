import { Trophy, Flame, Star, Heart, Zap, Award } from "lucide-react";

const badges = [
  { icon: Flame, label: "7 dias seguidos", unlocked: true, color: "text-coral" },
  { icon: Star, label: "Primeiro hábito", unlocked: true, color: "text-warning" },
  { icon: Heart, label: "Check-in de humor", unlocked: true, color: "text-destructive" },
  { icon: Zap, label: "5 hábitos no dia", unlocked: false, color: "text-warning" },
  { icon: Trophy, label: "30 dias de streak", unlocked: false, color: "text-primary" },
  { icon: Award, label: "Nível 10", unlocked: false, color: "text-lavender" },
];

interface RewardsViewProps {
  level: number;
  xp: number;
  xpMax: number;
}

const RewardsView = ({ level, xp, xpMax }: RewardsViewProps) => {
  return (
    <div className="space-y-5">
      {/* Level progress */}
      <div className="glass-card rounded-2xl p-5 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-3">
          <Trophy size={28} className="text-primary" />
        </div>
        <h3 className="text-lg font-bold text-foreground">Nível {level}</h3>
        <p className="text-xs text-muted-foreground mb-3">{xp} / {xpMax} XP</p>
        <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-700"
            style={{ width: `${(xp / xpMax) * 100}%` }}
          />
        </div>
      </div>

      {/* Badges */}
      <div>
        <h3 className="text-sm font-bold text-foreground mb-3">Suas conquistas</h3>
        <div className="grid grid-cols-3 gap-3">
          {badges.map(({ icon: Icon, label, unlocked, color }) => (
            <div
              key={label}
              className={`glass-card flex flex-col items-center gap-2 rounded-2xl p-4 transition-all ${
                unlocked ? "" : "opacity-40 grayscale"
              }`}
            >
              <Icon size={24} className={unlocked ? color : "text-muted-foreground"} />
              <span className="text-[10px] font-semibold text-center text-foreground leading-tight">
                {label}
              </span>
              {unlocked && (
                <span className="text-[9px] font-bold text-primary">✓ Desbloqueado</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsView;
