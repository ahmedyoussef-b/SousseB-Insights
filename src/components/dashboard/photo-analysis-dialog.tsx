'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Camera, HelpCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { AssistantResponse } from '@/components/assistant/response';
import { contextualPhotoAnalysis, type ContextualPhotoAnalysisOutput } from '@/ai/flows/contextual-photo-analysis';

interface PhotoAnalysisDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PhotoAnalysisDialog({ open, onOpenChange }: PhotoAnalysisDialogProps) {
  const [photo, setPhoto] = useState<File | null>(null);
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<ContextualPhotoAnalysisOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setPhoto(event.target.files[0]);
      setResponse(null); // Reset response when a new photo is selected
    }
  };

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!photo || !question) {
      toast({
        title: 'Champs requis',
        description: 'Veuillez fournir une photo et une question.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResponse(null);

    try {
      const photoDataUri = await fileToDataUri(photo);
      const result = await contextualPhotoAnalysis({
        photoDataUri,
        question,
      });
      setResponse(result);
    } catch (error) {
      console.error('Error during photo analysis:', error);
      toast({
        title: 'Erreur d\'analyse',
        description: 'Une erreur s\'est produite lors de l\'analyse de la photo.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Analyse Contextuelle de Photo</DialogTitle>
          <DialogDescription>
            Téléchargez une photo d'un équipement et posez une question à son sujet.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="photo">
              <Camera className="inline-block mr-2 h-4 w-4" />
              Photo de l'équipement
            </Label>
            <Input id="photo" type="file" accept="image/*" onChange={handleFileChange} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="question">
              <HelpCircle className="inline-block mr-2 h-4 w-4" />
              Votre question
            </Label>
            <Textarea
              id="question"
              placeholder="Ex: Quel est le seuil de pression normal pour cet équipement ?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyse en cours...
                </>
              ) : (
                'Analyser'
              )}
            </Button>
          </DialogFooter>
        </form>
        {response && <AssistantResponse response={response} />}
      </DialogContent>
    </Dialog>
  );
}
