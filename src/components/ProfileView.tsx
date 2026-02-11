import { User, ChevronRight, Bell, Moon, Shield, HelpCircle, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";
import { useHabits } from "@/hooks/useHabits";

const ProfileView = () => {
  const { signOut } = useAuth();
  const { profile } = useProfile();
  const { totalHabits, bestStreak } = useHabits();

  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("pt-BR", { month: "short", year: "numeric" })
    : "";

  const menuItems = [
    { icon: Bell, label: "Notificações e lembretes" },
    { icon: Moon, label: "Aparência" },
    { icon: Shield, label: "Privacidade" },
    { icon: HelpCircle, label: "Ajuda e suporte" },
  ];

  return (
    <div className="space-y-5">
      <div className="glass-card rounded-2xl p-6 flex flex-col items-center text-center">
        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-3">
          <User size={32} className="text-primary" />
        </div>
        <h3 className="text-lg font-bold text-foreground">{profile?.name || "Seu Perfil"}</h3>
        <p className="text-xs text-muted-foreground">Membro desde {memberSince}</p>
        <div className="mt-3 flex gap-4">
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">{totalHabits}</p>
            <p className="text-[10px] text-muted-foreground">Hábitos</p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">{bestStreak}</p>
            <p className="text-[10px] text-muted-foreground">Melhor streak</p>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        {menuItems.map(({ icon: Icon, label }, i) => (
          <button
            key={label}
            className={`flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-muted/50 transition-colors ${
              i < menuItems.length - 1 ? "border-b border-border/50" : ""
            }`}
          >
            <Icon size={18} className="text-muted-foreground" />
            <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
            <ChevronRight size={16} className="text-muted-foreground" />
          </button>
        ))}
      </div>

      {/* Logout */}
      <button
        onClick={signOut}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-destructive/20 bg-destructive/5 px-5 py-4 text-sm font-medium text-destructive transition-all hover:bg-destructive/10 active:scale-[0.98]"
      >
        <LogOut size={18} />
        Sair da conta
      </button>

      <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 p-5 text-center">
        <p className="text-sm font-bold text-foreground mb-1">✨ Florescer Premium</p>
        <p className="text-xs text-muted-foreground mb-3">
          Rotinas ilimitadas, relatórios e personalização profunda
        </p>
        <button className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-all active:scale-95">
          Conhecer planos
        </button>
      </div>
    </div>
  );
};

export default ProfileView;
