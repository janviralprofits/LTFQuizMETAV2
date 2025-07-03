import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

interface QuizQuestion {
  question: string;
  answers: string[];
}

const quizData: QuizQuestion[] = [
  {
    question: "What's the main reason you want to earn on YouTube?",
    answers: [
      "I want to escape my current job for something I enjoy more",
      "I want to stop trading time for money",
      "I want a way to earn passively over time"
    ]
  },
  {
    question: "Which of these best describes your situation right now?",
    answers: [
      "I'm working a 9-5 and looking for a better option",
      "I have savings and want to build a smart income stream",
      "I'm starting from scratch and want a proven path"
    ]
  },
  {
    question: "How much time can you realistically commit each week to earn extra income?",
    answers: [
      "1-3 hours",
      "4-8 hours",
      "10+ hours"
    ]
  },
  {
    question: "What would an extra full-time income from YouTube allow you to do?",
    answers: [
      "Quit my job and take back control of my time",
      "Support my family and reduce financial pressure",
      "Reinvest and grow multiple income streams",
      "Travel more and live life on my terms"
    ]
  },
  {
    question: "What feels like the hardest part about starting a faceless channel?",
    answers: [
      "I'm not sure how to choose the right channel idea",
      "I don't know where to find reliable freelancers",
      "I don't know what makes videos go viral",
      "I don't know how to monetize in multiple ways"
    ]
  },
  {
    question: "What would help you most right now to start earning from YouTube?",
    answers: [
      "A clear, step-by-step plan to follow",
      "Guidance from someone who's done it",
      "Access to a proven system that I can copy"
    ]
  }
];

export default function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = quizData[currentQuestionIndex];
  const progress = (currentQuestionIndex / quizData.length) * 100;
  const completedProgress = isCompleted ? 100 : progress;

  const handleAnswerSelect = (answerIndex: number) => {
    if (isTransitioning) return;
    
    setSelectedAnswer(answerIndex);
    
    // Store the answer
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setUserAnswers(newAnswers);

    // Wait a bit then proceed to next question
    setTimeout(() => {
      nextQuestion();
    }, 600);
  };

  const nextQuestion = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      if (currentQuestionIndex + 1 >= quizData.length) {
        setIsCompleted(true);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
      }
      setIsTransitioning(false);
    }, 300);
  };

  const handleCompletion = () => {
    // TODO: Implement funnel next step logic
    console.log('Quiz completed. User answers:', userAnswers);
    // For now, just show an alert
    alert('Thank you for completing the quiz! Your personalized plan is being prepared.');
  };

  return (
    <div className="quiz-gradient-bg flex items-center justify-center p-4 relative">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full bg-white bg-opacity-20 backdrop-blur-sm z-50">
        <div 
          className="progress-bar h-1 transition-all duration-500 ease-in-out"
          style={{ 
            width: `${completedProgress}%`,
            background: 'linear-gradient(90deg, hsl(213, 94%, 68%), hsl(231, 78%, 58%))'
          }}
        />
      </div>

      <AnimatePresence mode="wait">
        {!isCompleted ? (
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="quiz-card bg-white rounded-2xl p-8 md:p-12 max-w-2xl w-full mx-4"
          >
            {/* Question Counter */}
            <div className="text-sm text-gray-500 mb-6 text-center">
              Question {currentQuestionIndex + 1} of {quizData.length}
            </div>

            {/* Question */}
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center mb-8 leading-tight">
              {currentQuestion.question}
            </h1>

            {/* Answer Options */}
            <div className="space-y-4">
              {currentQuestion.answers.map((answer, index) => (
                <div
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`answer-option border-2 border-gray-200 rounded-xl p-6 flex items-center space-x-4 ${
                    selectedAnswer === index ? 'selected' : ''
                  }`}
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 font-medium">
                    {index + 1}
                  </div>
                  <p className="text-gray-800 font-medium">{answer}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="quiz-card bg-white rounded-2xl p-8 md:p-12 max-w-2xl w-full mx-4"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Complete!</h2>
              <p className="text-gray-600 mb-8">
                Thank you for completing our YouTube earnings assessment. Based on your responses, 
                we'll provide you with personalized recommendations.
              </p>
              
              <Button
                onClick={handleCompletion}
                className="bg-[hsl(231,78%,58%)] hover:bg-[hsl(213,94%,68%)] text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105"
                size="lg"
              >
                Get My Personalized Plan
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
