'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Skeleton } from '@/components/ui/skeleton';
import { Bot, Loader2 } from 'lucide-react';
import { generateCarePlan } from '@/ai/flows/generate-care-plan';
import { member, healthEvents, currentStatus } from '@/lib/mock-data';
import type { CarePlan } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function CarePlanPage() {
  const [carePlan, setCarePlan] = useState<CarePlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGeneratePlan = async () => {
    setIsLoading(true);
    setCarePlan(null);
    try {
      const healthData =
        `Recent Events: ${healthEvents
          .slice(-5)
          .map(e => e.title)
          .join(', ')}. ` +
        `Current Status: ${currentStatus
          .map(s => `${s.metric}: ${s.value} ${s.unit}`)
          .join(', ')}.`;

      const result = await generateCarePlan({
        memberPersona: member.persona,
        healthData: healthData,
        goals:
          'Primary goals are stress reduction and improving cardiovascular fitness.',
      });
      setCarePlan(result.plan);
    } catch (error) {
      console.error('Error generating care plan:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate care plan. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dynamic Care Plan</CardTitle>
        <CardDescription>
          An AI-generated, dynamic care plan for {member.name}.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-4">
          <Button onClick={handleGeneratePlan} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="mr-2 h-4 w-4" />
            )}
            {isLoading ? 'Generating Plan...' : 'Generate AI Care Plan'}
          </Button>

          {isLoading && (
            <div className="space-y-4">
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-8 w-1/3" />
              <div className="space-y-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          )}

          {carePlan && (
            <div className="space-y-6 pt-4">
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  Introduction
                </h3>
                <p className="text-muted-foreground mt-2">
                  {carePlan.introduction}
                </p>
              </div>
              <Accordion type="multiple" defaultValue={carePlan.sections.map(s => s.title)} className="w-full">
                {carePlan.sections.map(section => (
                  <AccordionItem value={section.title} key={section.title}>
                    <AccordionTrigger className="text-md font-semibold">{section.title}</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground mb-4">{section.content}</p>
                      <h4 className="font-semibold mb-2">Your Tasks:</h4>
                      <ul className="space-y-2">
                        {section.tasks.map(task => (
                           <li key={task.id} className="flex items-center space-x-2">
                             <Checkbox id={task.id} />
                             <label
                               htmlFor={task.id}
                               className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                             >
                               {task.description}
                             </label>
                           </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
