import MoodCheckin from "./MoodCheckin";
import type { MoodEntry } from "@/hooks/useMoodEntries";

interface MoodViewProps {
  entries: MoodEntry[];
  onSelect: (emoji: string, label: string) => void;
}

const MoodView = ({ entries, onSelect }: MoodViewProps) => {
  return (
    <div className="space-y-5">
      <MoodCheckin onSelect={onSelect} todayMood={entries[0]?.emoji} />

      <div className="glass-card rounded-2xl p-5">
        <h3 className="text-sm font-bold text-foreground mb-3">Histórico recente</h3>
        {entries.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-4">
            Nenhum registro ainda. Faça seu primeiro check-in! 💛
          </p>
        ) : (
          <div className="space-y-2">
            {entries.slice(0, 7).map((entry) => (
              <div key={entry.id} className="flex items-center gap-3 rounded-xl bg-muted/50 px-4 py-2.5">
                <span className="text-xl">{entry.emoji}</span>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-foreground">{entry.label}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {new Date(entry.created_at).toLocaleDateString("pt-BR", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-lavender/15 border border-lavender/25 p-4 text-center">
        <p className="text-xs text-foreground font-medium">
          💡 Registrar suas emoções ajuda a entender seus padrões e cuidar melhor da sua saúde mental.
        </p>
      </div>
    </div>
  );
};

export default MoodView;
