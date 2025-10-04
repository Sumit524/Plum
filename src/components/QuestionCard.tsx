import type { Question } from "../services/aiService";

interface Props {
  question: Question;
  selected: number | null;
  onSelect: (index: number) => void;
}

export default function QuestionCard({ question, selected, onSelect }: Props) {
  return (
    <div className="bg-white shadow-md p-6 rounded-2xl">
      <h2 className="text-xl font-semibold mb-4">{question.question}</h2>
      <div className="space-y-2">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={`block w-full text-left px-4 py-2 rounded-lg border ${
              selected === i
                ? "bg-blue-100 border-blue-500"
                : "border-gray-300 hover:bg-gray-50"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
