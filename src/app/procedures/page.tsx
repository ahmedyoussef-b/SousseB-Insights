
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, CheckSquare, Info, ChevronRight, AlertTriangle, ShieldAlert } from 'lucide-react';
import startupProcedures from '@/master-data/procedures/startup.json';
import shutdownProcedures from '@/master-data/procedures/shutdown.json';
import emergencyProcedures from '@/master-data/procedures/emergency.json';

const proceduresData = [
  ...startupProcedures,
  ...shutdownProcedures,
  ...emergencyProcedures,
];

type Step = {
  id: string;
  title: string;
  type: 'check' | 'group' | 'instruction';
  details?: string;
  steps?: Step[];
};

const StepIcon = ({ type }: { type: Step['type'] }) => {
  switch (type) {
    case 'check':
      return <CheckSquare className="h-5 w-5 text-primary" />;
    case 'instruction':
      return <Info className="h-5 w-5 text-muted-foreground" />;
    case 'group':
      return <div className="h-5 w-5" />; // groups are visually distinct, no icon needed inside
    default:
      return <div className="h-5 w-5" />;
  }
};

const AlarmBlock = ({ details }: { details: string }) => {
    const alarmMatch = details.match(/Alarme associée : ([^.(]*)/);
    const dangerMatch = details.match(/Danger : ([^.(]*)/);
    const remedyMatch = details.match(/Remède : (.*)/);

    if (!alarmMatch) return null;

    const dangerLabel = dangerMatch ? dangerMatch[1].trim() : 'Inconnu';
    
    let dangerIcon: React.ReactNode;
    let dangerColorClass: string;

    switch (dangerLabel.toLowerCase()) {
        case 'critique':
            dangerIcon = <AlertTriangle className="h-5 w-5 text-red-500" />;
            dangerColorClass = "border-red-500 bg-red-500/10";
            break;
        case 'élevé':
            dangerIcon = <ShieldAlert className="h-5 w-5 text-orange-500" />;
            dangerColorClass = "border-orange-500 bg-orange-500/10";
            break;
        case 'moyen':
            dangerIcon = <Info className="h-5 w-5 text-yellow-500" />;
            dangerColorClass = "border-yellow-500 bg-yellow-500/10";
            break;
        default:
            dangerIcon = <Info className="h-5 w-5 text-gray-500" />;
            dangerColorClass = "border-gray-500 bg-gray-500/10";
    }

    return (
        <div className={`mt-2 ml-8 p-3 border-l-4 rounded-r-md ${dangerColorClass}`}>
            <div className="flex items-center gap-2">
                {dangerIcon}
                <h5 className="font-semibold">Alerte : {alarmMatch[1].trim()}</h5>
            </div>
            <div className="mt-2 pl-7 text-sm space-y-1 text-foreground/80">
                <p>
                    <strong>Niveau de danger : </strong> {dangerLabel}
                </p>
                {remedyMatch && (
                    <p>
                        <strong>Remède : </strong> {remedyMatch[1].trim()}
                    </p>
                )}
            </div>
        </div>
    );
};

const ProcedureStep = ({ step, level = 0 }: { step: Step, level: number }) => {
  const isGroup = step.type === 'group' && step.steps && step.steps.length > 0;
  const hasAlarm = step.details?.includes('Alarme associée');

  if (isGroup) {
      return (
          <div className="my-2" style={{ paddingLeft: level > 0 ? `1rem` : '0' }}>
            <Accordion type="single" collapsible className="w-full bg-muted/30 rounded-lg">
              <AccordionItem value={step.id} className="border-0">
                <AccordionTrigger className="p-3 hover:no-underline [&[data-state=open]>svg]:rotate-90">
                   <div className="flex items-center gap-3">
                     <ChevronRight className="h-5 w-5 transform transition-transform duration-200" />
                     <p className="font-semibold text-card-foreground">{step.title}</p>
                   </div>
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <div className="pl-6 border-l-2 border-primary/20 ml-5">
                    {step.details && <p className="text-sm text-muted-foreground mb-2">{step.details}</p>}
                    {step.steps?.map((subStep) => (
                        <ProcedureStep key={subStep.id} step={subStep} level={level + 1} />
                    ))}
                   </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
      )
  }

  return (
    <div style={{ paddingLeft: level > 0 ? `1rem` : '0' }} className="py-3">
      <div className="flex items-start gap-3">
        <div className="mt-0.5">
            <StepIcon type={step.type} />
        </div>
        <div className="flex-1">
          <p className="font-medium text-card-foreground">{step.title}</p>
          {step.details && !hasAlarm && (
            <p className="text-sm text-muted-foreground mt-1">{step.details}</p>
          )}
        </div>
      </div>
      {hasAlarm && <AlarmBlock details={step.details!} />}
    </div>
  );
};

export default function ProceduresPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <header className="flex items-center justify-between space-y-2 mb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-2">
            <FileText />
            Procédures Opérationnelles
          </h2>
          <p className="text-muted-foreground">
            Liste des procédures standard et d'urgence pour la centrale.
          </p>
        </div>
      </header>
      
      <Accordion type="multiple" className="w-full space-y-4">
        {proceduresData.map((procedure) => (
          <Card key={procedure.id}>
            <AccordionItem value={procedure.id} className="border-b-0">
              <AccordionTrigger className="p-4 text-left hover:no-underline rounded-t-lg data-[state=open]:rounded-b-none data-[state=open]:bg-muted/50">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold">{procedure.name}</h3>
                    <Badge variant="outline">v{procedure.version}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground font-normal mt-1">{procedure.description}</p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4">
                 {procedure.steps.map((step) => (
                    <ProcedureStep key={step.id} step={step} level={0} />
                  ))}
              </AccordionContent>
            </AccordionItem>
          </Card>
        ))}
      </Accordion>
    </div>
  );
}
