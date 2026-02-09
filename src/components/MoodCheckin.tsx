import { useState } from "react";

const emotions = [
  { emoji: "😊", label: "Feliz" },
  { emoji: "😌", label: "Tranquilo" },
  { emoji: "😐", label: "Neutro" },
  { emoji: "😔", label: "Triste" },
  { emoji: "😤", label: "Estressado" },
  { emoji: "😴", label: "Cansado" },
];

interface MoodCheckinProps {
  onSelect: (emoji: string, label: string) => void;
  todayMood?: string;
}

const MoodCheckin = ({ onSelect, todayMood }: MoodCheckinProps) => {
  const [selected, setSelected] = useState<string | null>(todayMood || null);

  const handleSelect = (emoji: string, label: string) => {
    setSelected(emoji);
    onSelect(emoji, label);
  };

  return (
    <div className="glass-card rounded-2xl p-5">
      <h3 className="text-sm font-bold text-foreground mb-1">Como você está hoje?</h3>
      <p className="text-xs text-muted-foreground mb-4">Seu check-in emocional diário 💛</p>
      <div className="grid grid-cols-6 gap-2">
        {emotions.map(({ emoji, label }) => (
          <button
            key={emoji}
            onClick={() => handleSelect(emoji, label)}
            className={`flex flex-col items-center gap-1 rounded-xl p-2 transition-all duration-200 active:scale-90 ${
              selected === emoji
                ? "bg-primary/10 ring-2 ring-primary/30 scale-110"
                : "hover:bg-muted"
            }`}
          >
            <span className="text-2xl">{emoji}</span>
            <span className="text-[9px] text-muted-foreground font-medium">{label}</span>
          </button>
        ))}
      </div>
      {selected && (
        <p className="mt-3 text-xs text-center text-primary font-medium animate-fade-in-up">
          Registrado! Continue cuidando de você ✨
        </p>
      )}
    </div>
  );
};

export default MoodCheckin;
