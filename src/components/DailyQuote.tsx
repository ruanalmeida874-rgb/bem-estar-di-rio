const quotes = [
  "Cada pequeno passo conta. Continue! 🌱",
  "Você não precisa ser perfeito, só precisa ser constante. 💪",
  "A melhor versão de você se constrói dia a dia. ✨",
  "Gentileza consigo mesmo é o primeiro hábito. 💛",
  "Hoje é um novo dia para florescer. 🌻",
  "Progresso, não perfeição. 🚀",
  "Celebre cada conquista, por menor que seja. 🎉",
  "Respire fundo. Você está no caminho certo. 🌿",
];

const DailyQuote = () => {
  const today = new Date().getDate();
  const quote = quotes[today % quotes.length];

  return (
    <div className="rounded-2xl bg-primary/10 border border-primary/20 p-4">
      <p className="text-sm text-foreground font-medium italic text-center leading-relaxed">
        "{quote}"
      </p>
    </div>
  );
};

export default DailyQuote;
