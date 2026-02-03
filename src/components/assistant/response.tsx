'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, AlertTriangle, Info, Code } from 'lucide-react';
import type { ContextualPhotoAnalysisOutput } from '@/ai/flows/contextual-photo-analysis';
import type { EmergencyTripVoiceResponseOutput } from '@/ai/flows/emergency-trip-voice-response';
import type { HmiScreenAlarmExplanationOutput } from '@/ai/flows/hmi-screen-alarm-explanation';

type AssistantResponseProps = {
  response:
    | ContextualPhotoAnalysisOutput
    | EmergencyTripVoiceResponseOutput
    | HmiScreenAlarmExplanationOutput
    | null;
};

// Type guards to differentiate between response types
function isContextualResponse(response: any): response is ContextualPhotoAnalysisOutput {
  return response && 'answer' in response && !('priority' in response);
}

function isEmergencyResponse(response: any): response is EmergencyTripVoiceResponseOutput {
  return response && 'procedureSteps' in response && 'priority' in response && 'text' in response;
}

function isHmiResponse(response: any): response is HmiScreenAlarmExplanationOutput {
  return response && 'explanation' in response && 'remediationProcedure' in response;
}

export function AssistantResponse({ response }: AssistantResponseProps) {
  if (!response) {
    return null;
  }

  const getPriorityInfo = () => {
    if (isEmergencyResponse(response) || isHmiResponse(response)) {
      if (response.priority === 'critical') {
        return {
          icon: <AlertTriangle className="h-5 w-5 text-destructive" />,
          title: 'Réponse Critique',
          className: 'border-destructive bg-destructive/5 text-card-foreground',
          cardContentClassName: 'bg-card',
        };
      }
    }
    return {
      icon: <Info className="h-5 w-5 text-primary" />,
      title: 'Réponse de l\'Assistant',
      className: 'border-border bg-card',
      cardContentClassName: 'bg-card',
    };
  };

  const inEmergencyMode = (isEmergencyResponse(response) || isHmiResponse(response)) && response.priority === 'critical';
  const { icon, title, className, cardContentClassName } = getPriorityInfo();
  
  const procedureSteps = 'procedureSteps' in response ? response.procedureSteps : ('remediationProcedure' in response ? response.remediationProcedure.split(/\d+\.\s/).filter(s => s.trim()) : []);

  return (
    <Card className={`mt-4 ${className}`}>
      <CardHeader>
        <div className="flex items-center gap-3">
          {icon}
          <CardTitle className={`text-xl font-headline ${inEmergencyMode ? 'text-destructive-foreground' : ''}`}>{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className={`space-y-4 ${cardContentClassName} ${inEmergencyMode ? 'text-destructive-foreground' : ''}`}>
        {isContextualResponse(response) && <p>{response.answer}</p>}
        {isEmergencyResponse(response) && <p>{response.text}</p>}
        {isHmiResponse(response) && <p>{response.explanation}</p>}

        {(('equipmentId' in response && response.equipmentId) || ('alarmId' in response && response.alarmId)) && (
          <div>
            <Separator className="my-2" />
            <div className="flex flex-wrap gap-2 text-sm">
              {('equipmentId' in response && response.equipmentId) && (
                <Badge variant="secondary" className={inEmergencyMode ? 'bg-destructive-foreground/20 text-destructive-foreground' : ''}>
                  <Info className="mr-1 h-3 w-3" />
                  Équipement: <span className="font-semibold ml-1 font-code">{response.equipmentId}</span>
                </Badge>
              )}
              {('alarmId' in response && response.alarmId) && (
                <Badge variant="secondary" className={inEmergencyMode ? 'bg-destructive-foreground/20 text-destructive-foreground' : ''}>
                  <Code className="mr-1 h-3 w-3" />
                  Alarme: <span className="font-semibold ml-1 font-code">{response.alarmId}</span>
                </Badge>
              )}
            </div>
            <Separator className="my-2" />
          </div>
        )}

        {procedureSteps && procedureSteps.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2 font-headline">Procédure de Remède</h4>
            <div className="space-y-3">
              {procedureSteps.map((step, index) => (
                <div key={index} className={`flex items-start gap-3 p-3 rounded-md ${inEmergencyMode ? 'bg-destructive-foreground/10' : 'bg-background'}`}>
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full text-sm font-bold shrink-0 ${inEmergencyMode ? 'bg-destructive-foreground text-destructive' : 'bg-primary text-primary-foreground'}`}>
                    {index + 1}
                  </div>
                  <div className="flex-1 pt-0.5">
                    <p className="font-medium">{step}</p>
                  </div>
                  <Button variant="ghost" size="icon" className={`h-8 w-8 shrink-0 ${inEmergencyMode ? 'text-destructive-foreground hover:bg-destructive-foreground/20' : ''}`}>
                    <CheckCircle className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
