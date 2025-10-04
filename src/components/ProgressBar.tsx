interface ProgressBarProps {
    progress: number;
    className?: string;
  }
  
  export default function ProgressBar({ progress, className }: ProgressBarProps) {
    return (
      <div className={`w-full bg-gray-300 rounded-full h-4 ${className}`}>
        <div
          className="bg-gradient-to-r from-green-400 to-blue-500 h-4 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    );
  }
  