'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, Loader2, Mic, Upload, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { AssistantResponse } from '@/components/assistant/response';
import { hmiScreenAlarmExplanation, type HmiScreenAlarmExplanationOutput } from '@/ai/flows/hmi-screen-alarm-explanation';
import { emergencyTripVoiceResponse, type EmergencyTripVoiceResponseOutput } from '@/ai/flows/emergency-trip-voice-response';
import Link from 'next/link';

type ResponseType = HmiScreenAlarmExplanationOutput | EmergencyTripVoiceResponseOutput;

export default function EmergencyClientPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<ResponseType | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [transcript, setTranscript] = useState('');
  const { toast } = useToast();

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleHmiPhotoSubmit = async (file: File) => {
    if (!file) return;
    setPhoto(file);
    setIsLoading(true);
    setResponse(null);
    try {
      const photoDataUri = await fileToDataUri(file);
      const result = await hmiScreenAlarmExplanation({ photoDataUri });
      setResponse(result);
    } catch (error) {
      console.error('Error analyzing HMI photo:', error);
      toast({
        title: 'Erreur d\'analyse HMI',
        description: 'Impossible d\'analyser la photo de l\'écran HMI.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      handleHmiPhotoSubmit(event.target.files[0]);
    }
  };

  const handleTripReportSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!transcript.trim()) {
      toast({ title: 'Champ requis', description: 'Veuillez entrer la description de l\'alarme.', variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    setResponse(null);
    try {
      const result = await emergencyTripVoiceResponse(transcript);
      setResponse(result);
    } catch (error) {
      console.error('Error reporting trip:', error);
      toast({
        title: 'Erreur de signalement',
        description: 'Impossible de traiter le signalement du trip.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 sm:py-16">
      <header className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <div className="relative">
            <AlertTriangle className="h-12 w-12 text-yellow-300" />
            <div className="absolute inset-0 bg-yellow-400/50 rounded-full animate-ping -z-10"></div>
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-white">Mode Urgence</h1>
            <p className="text-yellow-200/80">Procédures critiques et actions immédiates.</p>
          </div>
        </div>
        <Button asChild variant="outline" className="bg-transparent text-white hover:bg-white/10 border-white/50">
          <Link href="/">
            <X className="mr-2 h-4 w-4" /> Quitter
          </Link>
        </Button>
      </header>

      <main>
        <Card className="bg-black/20 border-white/20 text-white backdrop-blur-sm shadow-2xl shadow-red-900/50">
          <CardContent className="p-4 sm:p-6">
            <Tabs defaultValue="hmi-photo" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-black/20 text-white/80">
                <TabsTrigger value="hmi-photo" className="data-[state=active]:bg-destructive data-[state=active]:text-white">Alarme HMI</TabsTrigger>
                <TabsTrigger value="voice-trip" className="data-[state=active]:bg-destructive data-[state=active]:text-white">Trip Vocal</TabsTrigger>
              </TabsList>
              <TabsContent value="hmi-photo" className="mt-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Analyser une alarme HMI</h3>
                  <p className="text-white/70 mb-4">Prenez une photo de l'écran HMI affichant l'alarme.</p>
                  <div className="relative border-2 border-dashed border-white/30 rounded-lg p-8 flex justify-center items-center hover:bg-white/5 transition-colors">
                    <Input
                      id="hmi-photo-input"
                      type="file"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept="image/*"
                      onChange={handleFileChange}
                      disabled={isLoading}
                    />
                    <div className="text-center pointer-events-none">
                      <Upload className="mx-auto h-12 w-12 text-white/50" />
                      <h4 className="mt-4 text-lg font-medium text-white">
                        {photo ? photo.name : 'Cliquez ou glissez-déposez une image'}
                      </h4>
                      <p className="mt-1 text-sm text-white/60">
                        L'analyse démarre automatiquement.
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="voice-trip" className="mt-6">
                <form onSubmit={handleTripReportSubmit} className="space-y-4">
                  <h3 className="text-xl font-semibold text-center">Signaler un trip</h3>
                  <p className="text-white/70 text-center">Décrivez l'alarme de déclenchement comme vous la liriez à haute voix.</p>
                   <div className="relative">
                    <Textarea
                      value={transcript}
                      onChange={(e) => setTranscript(e.target.value)}
                      placeholder="Ex: 'Trip TG1 sur-vitesse...'"
                      className="bg-black/20 border-white/30 text-white placeholder:text-white/50 min-h-[120px] resize-none focus:ring-destructive"
                      rows={4}
                      disabled={isLoading}
                    />
                     <Mic className="absolute right-3 top-3 h-5 w-5 text-white/50" />
                  </div>
                  <Button type="submit" disabled={isLoading} className="w-full bg-destructive hover:bg-destructive/90 text-white text-lg py-6">
                    {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : 'Obtenir la procédure de remède'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
            
            {isLoading && (
              <div className="flex justify-center items-center p-8 text-lg">
                <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                Analyse en cours, veuillez patienter...
              </div>
            )}
            
            {response && (
                <div className="mt-6">
                    <AssistantResponse response={response} />
                </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
