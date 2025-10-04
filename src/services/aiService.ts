export interface Question {
    question: string;
    options: string[];
    correctIndex: number;
  }
  
  export const fetchAIQuestions = async (topic: string): Promise<Question[]> => {
    try {
      // 🔁 Simulated API delay
      await new Promise((res) => setTimeout(res, 2000));
  
      // ✅ Simulated AI JSON output (replace with OpenAI API call)
      return [
        {
          question: `What is a key feature of ${topic}?`,
          options: ["Speed", "Security", "Scalability", "All of the above"],
          correctIndex: 3,
        },
        {
          question: `When was ${topic} introduced widely?`,
          options: ["1990", "2000", "2010", "2020"],
          correctIndex: 2,
        },
        {
          question: `Which of these best describes ${topic}?`,
          options: [
            "Old concept",
            "Emerging trend",
            "Obsolete idea",
            "None of these",
          ],
          correctIndex: 1,
        },
        {
          question: `Who benefits most from ${topic}?`,
          options: ["Consumers", "Developers", "Businesses", "All"],
          correctIndex: 3,
        },
        {
          question: `Which is a challenge in ${topic}?`,
          options: ["Privacy", "Speed", "Cost", "Design"],
          correctIndex: 0,
        },
      ];
    } catch (err) {
      console.error(err);
      throw new Error("Failed to fetch questions. Please retry.");
    }
  };
  