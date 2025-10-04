import { useState } from "react";
import TopicSelection from "./pages/TopicSelection";
import QuizScreen from "./pages/QuizScreen";
import ResultScreen from "./pages/ResultScreen";

function App() {
  const [stage, setStage] = useState<"topic" | "quiz" | "result">("topic");
  const [topic, setTopic] = useState("");
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  const startQuiz = (t: string) => {
    setTopic(t);
    setStage("quiz");
  };

  const finishQuiz = (s: number, tot: number) => {
    setScore(s);
    setTotal(tot);
    setStage("result");
  };

  const restart = () => {
    setStage("topic");
    setTopic("");
    setScore(0);
    setTotal(0);
  };

  if (stage === "topic") return <TopicSelection onTopicSelect={startQuiz} />;
  if (stage === "quiz") return <QuizScreen topic={topic} onFinish={finishQuiz} />;
  if (stage === "result") return <ResultScreen score={score} total={total} onRestart={restart} />;

  return null;
}

export default App;
