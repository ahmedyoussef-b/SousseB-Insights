"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mic, Send } from "lucide-react";
import { Card } from "@/components/ui/card";

export function CommandBar() {
  return (
    <Card>
      <div className="flex w-full items-center space-x-2 p-2">
        <Input 
          type="text" 
          placeholder="Poser une question ou dicter une commande... (ex: 'Procédure démarrage froid TG1')" 
          className="flex-grow bg-background text-base border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <Button variant="ghost" size="icon">
          <Mic className="h-5 w-5" />
          <span className="sr-only">Utiliser le microphone</span>
        </Button>
        <Button>
          <Send className="h-5 w-5" />
          <span className="sr-only">Envoyer</span>
        </Button>
      </div>
    </Card>
  );
}
