'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { AIAssistant } from '@/components/shared/ai-assistant';
import { Progress } from '@/components/ui/progress';
import { getQuizFeedback } from '@/ai/quiz-feedback-flow';

type Question = {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

function QuizResults({ score, totalQuestions, onReset }: { score: number, totalQuestions: number, onReset: () => void }) {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeedback = async () => {
      setIsLoading(true);
      try {
        const result = await getQuizFeedback({ score, totalQuestions });
        setFeedback(result.feedback);
      } catch (error) {
        console.error("Failed to get quiz feedback:", error);
        setFeedback("Could not load AI feedback at this time.");
      }
      setIsLoading(false);
    };
    fetchFeedback();
  }, [score, totalQuestions]);


  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Quiz Complete!</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <p className="text-4xl font-bold">{Math.round((score / totalQuestions) * 100)}%</p>
        <p className="text-xl">Your score: {score} out of {totalQuestions}</p>
        <Card className="text-left">
          <CardHeader>
            <CardTitle className="text-lg">AI Performance Review</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Analyzing your results...</span>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{feedback}</p>
            )}
          </CardContent>
        </Card>
      </CardContent>
      <CardFooter>
        <Button onClick={onReset} className="mx-auto">Try Again</Button>
      </CardFooter>
    </Card>
  )
}

export function QuizView({ questions }: { questions: Question[] }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.answer;

  const handleNext = () => {
    if (isAnswered && isCorrect) {
      setScore(score + 1);
    }
    setIsAnswered(false);
    setSelectedAnswer(null);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };
  
  const handleAnswerSubmit = () => {
    if(selectedAnswer) {
      setIsAnswered(true);
    }
  }
  
  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsAnswered(false);
    setSelectedAnswer(null);
  }

  if (currentQuestionIndex >= questions.length) {
    return <QuizResults score={score} totalQuestions={questions.length} onReset={resetQuiz} />;
  }
  
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
        <Progress value={progress} className="w-full" />
        <Card>
        <CardHeader>
            <CardTitle>Question {currentQuestionIndex + 1}</CardTitle>
            <p className="pt-2 text-lg">{currentQuestion.question}</p>
        </CardHeader>
        <CardContent className="space-y-4">
            <RadioGroup
            value={selectedAnswer ?? ''}
            onValueChange={setSelectedAnswer}
            disabled={isAnswered}
            className="space-y-2"
            >
            {currentQuestion.options.map((option, index) => (
                <Label key={index} htmlFor={`option-${index}`} className="flex items-center space-x-3 p-3 rounded-md border hover:bg-muted/50 cursor-pointer has-[:checked]:bg-muted has-[:checked]:border-primary">
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <span>{option}</span>
                </Label>
            ))}
            </RadioGroup>
            {isAnswered && (
            <Alert variant={isCorrect ? "default" : "destructive"}>
                {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                <AlertTitle>{isCorrect ? 'Correct!' : 'Incorrect'}</AlertTitle>
                <AlertDescription>
                    {currentQuestion.explanation}
                    {!isCorrect && <AIAssistant 
                                      activityType="quiz" 
                                      topic={currentQuestion.question}
                                      userAnswer={selectedAnswer || ''}
                                      performanceMetrics={`Got question ${currentQuestionIndex+1} incorrect.`}
                                      />}
                </AlertDescription>
            </Alert>
            )}
        </CardContent>
        <CardFooter>
            {isAnswered ? (
            <Button onClick={handleNext} className="ml-auto">
                {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </Button>
            ) : (
                <Button onClick={handleAnswerSubmit} disabled={!selectedAnswer} className="ml-auto">
                Submit
            </Button>
            )}
        </CardFooter>
        </Card>
    </div>
  );
}
