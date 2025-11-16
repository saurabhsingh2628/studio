'use client';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Lightbulb, Loader2 } from 'lucide-react';
import { analyzeUserPerformance, AnalyzeUserPerformanceInput } from '@/ai/ai-helpful-tooltip';
import { useState } from 'react';

export function AIAssistant({
  activityType,
  topic,
  userAnswer,
  simulationData,
  performanceMetrics
}: Partial<AnalyzeUserPerformanceInput>) {
  const [tip, setTip] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getHelpfulTip = async () => {
    setIsLoading(true);
    setError(null);
    setTip(null);
    try {
      const input: AnalyzeUserPerformanceInput = {
        activityType: activityType || 'simulation',
        topic: topic || 'Unknown topic',
        performanceMetrics: performanceMetrics || 'n/a',
        userAnswer: userAnswer,
        simulationData: simulationData,
      };
      const result = await analyzeUserPerformance(input);
      setTip(result.helpfulInformation);
    } catch (e: any) {
      setError('Sorry, the AI assistant is not available right now.');
      console.error(e);
    }
    setIsLoading(false);
  };

  return (
    <Popover onOpenChange={(open) => {
      if (open && !tip && !isLoading && !error) {
        getHelpfulTip();
      }
    }}>
      <PopoverTrigger asChild>
        <Button variant="link" size="sm" className="p-0 h-auto mt-2">
          <Lightbulb className="mr-2 h-4 w-4" />
          Need a hint?
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">AI Assistant</h4>
            {isLoading && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating hint...</span>
              </div>
            )}
            {error && <p className="text-sm text-destructive">{error}</p>}
            {tip && (
              <p className="text-sm text-muted-foreground">
                {tip}
              </p>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
