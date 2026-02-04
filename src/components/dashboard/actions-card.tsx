'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PhotoAnalysisDialog } from '@/components/dashboard/photo-analysis-dialog';
import { Camera } from 'lucide-react';

export function ActionsCard() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <Card 
        className="w-full h-full cursor-pointer group"
        onClick={() => setIsDialogOpen(true)}
      >
        <CardContent className="p-0 relative h-full aspect-[4/3]">
          <Image
            src="/IMG_20220818_041128_121.jpg"
            alt="Analyse de photo d'équipement"
            fill
            className="object-cover rounded-lg"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
            <Camera className="h-10 w-10 mb-2" />
            <p className="font-semibold text-lg">Analyser cette Photo</p>
          </div>
        </CardContent>
      </Card>
      <PhotoAnalysisDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
}
