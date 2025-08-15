'use client';

import { useState } from 'react';
import type { FC } from 'react';
import { summarizeDecisionRationale } from '@/ai/flows/summarize-decision-rationale';
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Decision } from '@/lib/types';
import { member } from '@/lib/mock-data';
import { Bot, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

interface RationaleViewProps {
  decision: Decision;
}

const RationaleView: FC<RationaleViewProps> = ({ decision }) => {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    setIsLoading(true);
    setSummary('');
    try {
      const result = await summarizeDecisionRationale({
        decisionText: decision.decisionText,
        memberPersona: member.persona,
        healthData: decision.relatedData,
        constraints: decision.constraints,
      });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error summarizing decision:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate summary. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AccordionItem value={decision.id}>
      <AccordionTrigger>
        <div className="flex justify-between w-full pr-4">
          <span>{decision.title}</span>
          <span className="text-sm text-muted-foreground">{format(new Date(decision.date), 'MMMM d, yyyy')}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-4 p-2">
          <div>
            <h4 className="font-semibold text-sm mb-1">Full Rationale</h4>
            <p className="text-sm text-muted-foreground">{decision.decisionText}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-1">Related Data</h4>
            <p className="text-sm text-muted-foreground">{decision.relatedData}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-1">Constraints Considered</h4>
            <p className="text-sm text-muted-foreground">{decision.constraints}</p>
          </div>
          
          <Button onClick={handleSummarize} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="mr-2 h-4 w-4" />
            )}
            {isLoading ? 'Generating...' : 'Summarize with AI'}
          </Button>

          {summary && (
            <div className="mt-4 rounded-md border bg-background/50 p-4">
              <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <Bot className="h-4 w-4 text-primary" />
                AI Summary
              </h4>
              <p className="text-sm text-foreground">{summary}</p>
            </div>
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default RationaleView;
