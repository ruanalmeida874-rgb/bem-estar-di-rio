import { User, ChevronRight, Bell, Moon, Shield, HelpCircle } from "lucide-react";

const ProfileView = () => {
  const menuItems = [
    { icon: Bell, label: "Notificações e lembretes" },
    { icon: Moon, label: "Aparência" },
    { icon: Shield, label: "Privacidade" },
    { icon: HelpCircle, label: "Ajuda e suporte" },
  ];

  return (
    <div className="space-y-5">
      {/* Avatar */}
      <div className="glass-card rounded-2xl p-6 flex flex-col items-center text-center">
        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-3">
          <User size={32} className="text-primary" />
        </div>
        <h3 className="text-lg font-bold text-foreground">Seu Perfil</h3>
        <p className="text-xs text-muted-foreground">Membro desde fev 2026</p>
        <div className="mt-3 flex gap-4">
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">28</p>
            <p className="text-[10px] text-muted-foreground">Dias ativos</p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">6</p>
            <p className="text-[10px] text-muted-foreground">Hábitos</p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">12</p>
            <p className="text-[10px] text-muted-foreground">Melhor streak</p>
          </div>
        </div>
      </div>

      {/* Menu */}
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

      {/* Premium CTA */}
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
