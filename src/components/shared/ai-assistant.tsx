'use client';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Lightbulb } from 'lucide-react';

export function AIAssistant({ concept }: { concept: string }) {

    // In a real implementation, you would call a Genkit AI flow here.
    // For now, we use a static placeholder message.
    const getHelpfulTip = () => {
        // Example:
        // const tip = await getHelpfulTipFlow.run({ concept });
        // return tip;
        return `Here's a hint about: "${concept}". The AI would provide a detailed explanation or a simpler analogy to help you understand this concept better.`;
    }

    return (
        <Popover>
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
                        <p className="text-sm text-muted-foreground">
                            {getHelpfulTip()}
                        </p>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}
