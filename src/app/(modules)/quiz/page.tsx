import { QuizView } from '@/components/quiz/quiz-view';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { quizQuestions } from '@/lib/data';

export default function QuizPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Test Your Knowledge</CardTitle>
          <CardDescription>
            Take this interactive quiz to check your understanding of core networking concepts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <QuizView questions={quizQuestions} />
        </CardContent>
      </Card>
    </div>
  );
}
