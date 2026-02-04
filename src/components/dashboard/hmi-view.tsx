'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle } from 'lucide-react';

export function HmiView() {
  return (
    <Card className="h-full w-full overflow-hidden">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                 <CardTitle className="font-headline">Vue Générale du Bloc</CardTitle>
                <CardDescription>Synoptique B0GN11.</CardDescription>
            </div>
            <Badge variant="destructive">
                <AlertTriangle className="mr-2 h-4 w-4" />
                DEFAUT AUTOMATES DE MESURES
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="relative flex justify-center items-center h-[calc(100%-4rem)] p-2 md:p-6">
        <Image
            src="/synoptic.png"
            alt="Vue synoptique de la centrale"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0"
        />
      </CardContent>
    </Card>
  );
}
