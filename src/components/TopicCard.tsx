interface Props {
    topic: string;
    onSelect: (topic: string) => void;
    className?: string; // optional for external customization
  }
  
  export default function TopicCard({ topic, onSelect, className }: Props) {
    return (
      <div
        className={`
          bg-white text-gray-800 rounded-2xl shadow-2xl p-6 font-semibold text-lg text-center cursor-pointer
          hover:scale-105 transform transition-all duration-300
          ${className ?? ""}
        `}
        onClick={() => onSelect(topic)}
      >
        {topic}
      </div>
    );
  }
  