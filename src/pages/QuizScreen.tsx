import { useEffect, useState } from "react";
import { fetchAIQuestions } from "../services/aiService";
import type { Question } from "../services/aiService";
import QuestionCard from "../components/QuestionCard";
import Loader from "../components/Loader";
import ProgressBar from "../components/ProgressBar";

interface Props {
  topic: string;
  onFinish: (score: number, total: number) => void;
}

export default function QuizScreen({ topic, onFinish }: Props) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  useEffect(() => {
    fetchAIQuestions(topic)
      .then((data) => {
        setQuestions(data);
        setAnswers(new Array(data.length).fill(null));
      })
      .finally(() => setLoading(false));
  }, [topic]);

  if (loading) return <Loader />;

  const handleSelect = (index: number) => {
    const newAns = [...answers];
    newAns[current] = index;
    setAnswers(newAns);
  };

  const next = () => {
    if (current < questions.length - 1) setCurrent(current + 1);
    else {
      const score = questions.reduce(
        (acc, q, i) => (answers[i] === q.correctIndex ? acc + 1 : acc),
        0
      );
      onFinish(score, questions.length);
    }
  };

  const prev = () => current > 0 && setCurrent(current - 1);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 text-white transition-all duration-700">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-6 drop-shadow-lg">
        {topic} Quiz
      </h1>

      <ProgressBar
        progress={((current + 1) / questions.length) * 100}
        className="h-4 rounded-full shadow-lg w-full max-w-xl"
      />

      <div className="w-full max-w-xl mt-8 bg-white text-gray-800 rounded-2xl shadow-2xl p-6 transition-transform transform hover:scale-105">
        <QuestionCard
          question={questions[current]}
          selected={answers[current]}
          onSelect={handleSelect}
        />
      </div>

      <div className="flex justify-between w-full max-w-xl mt-8">
        <button
          onClick={prev}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-xl font-semibold shadow-lg hover:bg-gray-300 transition-colors disabled:opacity-50"
          disabled={current === 0}
        >
          Previous
        </button>
        <button
          onClick={next}
          className="px-6 py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:from-green-500 hover:to-blue-600 transition-all"
        >
          {current === questions.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
