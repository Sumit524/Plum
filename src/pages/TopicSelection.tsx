import TopicCard from "../components/TopicCard";

interface Props {
  onTopicSelect: (topic: string) => void;
}

export default function TopicSelection({ onTopicSelect }: Props) {
  const topics = ["Wellness", "Tech Trends", "AI Ethics", "Space Science"];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-8 drop-shadow-lg animate-pulse">
        Select a Topic
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl">
        {topics.map((t) => (
          <TopicCard
            key={t}
            topic={t}
            onSelect={onTopicSelect}
            className="bg-white text-gray-800 rounded-2xl shadow-2xl p-6 font-semibold text-lg text-center cursor-pointer hover:scale-105 transform transition-all duration-300"
          />
        ))}
      </div>
    </div>
  );
}
