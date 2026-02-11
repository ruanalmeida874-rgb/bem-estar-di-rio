import { useState } from "react";
import { Plus, X } from "lucide-react";

interface AddHabitDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (data: { name: string; icon: string; color: string; period: string }) => void;
}

const icons = ["💧", "🧘", "🏃", "📖", "📵", "🤸", "🥗", "💤", "✍️", "🎵", "🧹", "💊"];
const colors = [
  { value: "primary", label: "Verde", className: "bg-primary" },
  { value: "accent", label: "Coral", className: "bg-accent" },
  { value: "coral", label: "Pêssego", className: "bg-coral" },
  { value: "lavender", label: "Lavanda", className: "bg-lavender" },
  { value: "sky", label: "Céu", className: "bg-sky" },
];
const periods = [
  { value: "manhã", label: "🌅 Manhã" },
  { value: "tarde", label: "☀️ Tarde" },
  { value: "noite", label: "🌙 Noite" },
];

const AddHabitDialog = ({ open, onClose, onAdd }: AddHabitDialogProps) => {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("💧");
  const [color, setColor] = useState("primary");
  const [period, setPeriod] = useState("manhã");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name: name.trim(), icon, color, period });
    setName("");
    setIcon("💧");
    setColor("primary");
    setPeriod("manhã");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-foreground/30 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-md bg-card rounded-t-3xl p-6 space-y-4 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Novo hábito</h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-muted">
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Nome do hábito"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />

          {/* Icon picker */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-2">Ícone</p>
            <div className="flex flex-wrap gap-2">
              {icons.map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIcon(i)}
                  className={`text-xl p-2 rounded-xl transition-all ${icon === i ? "bg-primary/15 ring-2 ring-primary/30 scale-110" : "hover:bg-muted"}`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {/* Color picker */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-2">Cor</p>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setColor(c.value)}
                  className={`h-8 w-8 rounded-full ${c.className} transition-all ${color === c.value ? "ring-2 ring-offset-2 ring-primary scale-110" : ""}`}
                />
              ))}
            </div>
          </div>

          {/* Period */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-2">Período</p>
            <div className="flex gap-2">
              {periods.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPeriod(p.value)}
                  className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all ${
                    period === p.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Plus size={16} /> Criar hábito
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddHabitDialog;
