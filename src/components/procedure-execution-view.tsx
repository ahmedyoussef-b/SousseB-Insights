
'use client';

import type { Procedure, ProcedureStep } from '@/types/db';
import { CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Check, CircleDot, Info } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const StepIcon = ({ type }: { type: ProcedureStep['type'] }) => {
  switch (type) {
    case 'group':
      return <CircleDot className="h-5 w-5 text-muted-foreground" />;
    case 'check':
      return <Checkbox className="h-5 w-5 mt-1" />;
    case 'instruction':
      return <Info className="h-5 w-5 text-blue-500 mt-1" />;
    default:
      return null;
  }
};

const extractAlarmDetails = (details: string) => {
    const alarmMatch = details.match(/Alarme associée : (.*?)\. Danger : (.*?)\. Remède : (.*)/);
    if (alarmMatch) {
        const [, alarm, danger, remedy] = alarmMatch;
        return { alarm, danger, remedy };
    }
    const dangerMatch = details.match(/Danger : (.*?)\((.*?)\)\. Remède : (.*)/);
     if (dangerMatch) {
        const [, danger, level, remedy] = dangerMatch;
        return { alarm: 'Général', danger: `${danger} (${level})`, remedy };
    }
    return null;
}

const getDangerVariant = (danger: string): 'default' | 'destructive' => {
    if (danger.toLowerCase().includes('critique') || danger.toLowerCase().includes('élevé')) {
        return 'destructive';
    }
    return 'default';
};

const ProcedureStepView = ({ step, stepNumber }: { step: ProcedureStep, stepNumber: string }) => {
  const alarmDetails = step.details ? extractAlarmDetails(step.details) : null;
  const cleanDetails = step.details?.replace(/Alarme associée.*|Danger.*|Remède.*/, '').trim();

  if (step.type === 'group') {
    return (
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value={step.id} className="border-b-0">
          <AccordionTrigger className="font-semibold text-base hover:no-underline rounded-md p-3 data-[state=open]:bg-muted/50">
            <div className='flex items-center gap-3'>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold shrink-0">
                    {stepNumber}
                </div>
                <span className="text-left">{step.title}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pl-12 pr-4 pt-2 pb-2 border-l-2 ml-7">
            {step.details && !alarmDetails && <p className="text-muted-foreground mb-4">{step.details}</p>}
            <div className="space-y-4">
                {step.steps?.map((subStep, index) => (
                    <ProcedureStepView key={subStep.id} step={subStep} stepNumber={`${stepNumber}.${index + 1}`} />
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }

  return (
    <div className="flex flex-col gap-2 pl-4 py-2">
        <div className="flex items-start gap-4">
            <StepIcon type={step.type} />
            <div className='flex-1'>
                <p className="font-medium leading-tight">{step.title}</p>
                {cleanDetails && <p className="text-muted-foreground text-sm mt-1">{cleanDetails}</p>}
            </div>
        </div>
        {alarmDetails && (
            <Alert variant={getDangerVariant(alarmDetails.danger)} className="ml-9 mt-2">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Danger: {alarmDetails.danger}</AlertTitle>
                <AlertDescription>
                    {alarmDetails.alarm !== 'Général' && <p><strong>Alarme:</strong> {alarmDetails.alarm}</p>}
                    <p><strong>Remède:</strong> {alarmDetails.remedy}</p>
                </AlertDescription>
            </Alert>
        )}
    </div>
  );
};


export function ProcedureExecutionView({ procedure }: { procedure: Procedure }) {
  return (
    <CardContent className="p-0 sm:p-4 md:p-6">
      <div className="space-y-2">
        {procedure.steps.map((step, index) => (
          <ProcedureStepView key={step.id} step={step} stepNumber={`${index + 1}`} />
        ))}
      </div>
      <Separator className='my-6'/>
      <div className='flex justify-end gap-2 px-4 pb-4 sm:px-0 sm:pb-0'>
        <Button variant="outline">Suspendre la procédure</Button>
        <Button>
            Terminer la procédure <Check className='ml-2'/>
        </Button>
      </div>
    </CardContent>
  );
}
