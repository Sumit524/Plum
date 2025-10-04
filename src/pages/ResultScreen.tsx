// ResultScreen.tsx
interface Props {
    score: number;
    total: number;
    onRestart: () => void;
  }
  
  export default function ResultScreen({ score, total, onRestart }: Props) {
    const getFeedback = () => {
      const percent = (score / total) * 100;
      if (percent === 100) return "🌟 Perfect score! You're a master!";
      if (percent >= 80) return "💪 Great job! You know your stuff!";
      if (percent >= 50) return "👍 Not bad! Keep learning!";
      return "🧠 Don’t worry — every expert starts somewhere!";
    };
  
    const percent = Math.round((score / total) * 100);
  
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg animate-pulse">
          Quiz Complete!
        </h1>
        <p className="text-xl md:text-2xl mb-4 bg-white/20 px-6 py-2 rounded-full shadow-lg font-semibold">
          You scored {score} out of {total} ({percent}%)
        </p>
        <p className="text-2xl md:text-3xl font-bold mb-8 text-yellow-200 drop-shadow-md animate-bounce">
          {getFeedback()}
        </p>
        <button
          onClick={onRestart}
          className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-semibold px-8 py-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-all"
        >
          Try Again
        </button>
      </div>
    );
  }
  