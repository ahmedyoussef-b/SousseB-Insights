'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertTriangle, Book, HardDrive } from 'lucide-react';
import systemsB1 from '@/master-data/B1.json';
import systemsB2 from '@/master-data/B2.json';
import { plantZones } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

type SystemData = {
  id: string;
  label: string;
  description: string;
  systems: { external_id: string; label_fr: string }[];
};

const tg1Data: SystemData = {
  id: 'TG1',
  label: 'Turbine à Gaz 1 (TG1)',
  description: plantZones.find(z => z.id === 'B1')?.description || '',
  systems: systemsB1.filter(s => s.external_id.startsWith('B1.T')).map(s => ({ external_id: s.external_id, label_fr: s.label_fr })),
};

const tg2Data: SystemData = {
  id: 'TG2',
  label: 'Turbine à Gaz 2 (TG2)',
  description: plantZones.find(z => z.id === 'B2')?.description || '',
  systems: systemsB2.filter(s => s.external_id.startsWith('B2.T')).map(s => ({ external_id: s.external_id, label_fr: s.label_fr })),
};


function SystemDetailDrawer({ open, onOpenChange, system }: { open: boolean; onOpenChange: (open: boolean) => void; system: SystemData | null }) {
  if (!system) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg w-full">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl">{system.label}</SheetTitle>
          <SheetDescription>{system.description}</SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <h4 className="font-semibold text-lg mb-2 font-headline">Systèmes Associés</h4>
          <ScrollArea className="h-[calc(100vh-12rem)]">
            <div className="space-y-3 pr-4">
              {system.systems.map(sys => (
                <Card key={sys.external_id} className="p-3">
                  <p className="font-semibold text-sm">{sys.label_fr}</p>
                  <div className="flex items-center justify-between mt-1">
                    <Badge variant="outline" className="font-code text-xs">{sys.external_id}</Badge>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="h-6 w-6"><Book className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer" title="Voir procédures" /></Button>
                      <Button variant="ghost" size="icon" className="h-6 w-6"><HardDrive className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer" title="Voir données" /></Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function HmiView() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [selectedSystem, setSelectedSystem] = useState<SystemData | null>(null);

  const handleSystemClick = (system: SystemData) => {
    setSelectedSystem(system);
    setDrawerOpen(true);
  };
  
  const ValueDisplay = ({ value, unit, x, y, className }: { value: string; unit: string; x: number; y: number, className?: string; }) => (
    <g transform={`translate(${x}, ${y})`} className={cn("font-code text-lg fill-current", className)}>
      <text textAnchor="end" x="-4">{value}</text>
      <text textAnchor="start" x="4" className="text-sm fill-muted-foreground">{unit}</text>
    </g>
  );

  return (
    <Card className="h-full w-full overflow-hidden">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                 <CardTitle className="font-headline">Vue Générale du Bloc</CardTitle>
                <CardDescription>Jumeau numérique interactif du synoptique B0GN11.</CardDescription>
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
        <svg viewBox="0 0 800 500" className="relative z-10 w-full h-full">
          {/* Styles */}
          <defs>
            <style>{`
              .pipe { fill: none; stroke-width: 4; }
              .pipe-steam-hp { stroke: #F59E0B; } /* orange-400 */
              .pipe-steam-bp { stroke: #FBBF24; } /* amber-300 */
              .pipe-water { stroke: #38BDF8; } /* sky-400 */
              .pipe-gas { stroke: #F87171; } /* red-400 */
              .component { stroke: hsl(var(--muted-foreground)); stroke-width: 1.5; fill: hsl(var(--card)); }
              .component-text { font-family: 'Inter', sans-serif; font-size: 10px; fill: hsl(var(--muted-foreground)); text-anchor: middle; }
              .value-text { font-family: 'Source Code Pro', monospace; font-size: 14px; fill: hsl(var(--foreground)); }
              .unit-text { font-family: 'Inter', sans-serif; font-size: 10px; fill: hsl(var(--muted-foreground)); }
              .clickable { cursor: pointer; }
              .clickable:hover > rect { stroke: hsl(var(--primary)); stroke-width: 2.5; }
            `}</style>
          </defs>

          {/* Background Elements */}
          <rect width="800" height="500" fill="transparent" />
          
          {/* TG1 Section (Left) */}
          <g transform="translate(50, 250)" className="clickable" onClick={() => handleSystemClick(tg1Data)}>
            <rect x="-40" y="-100" width="180" height="200" rx="8" ry="8" fill="hsl(var(--card))" stroke="hsl(var(--muted-foreground))" strokeWidth="1" fill-opacity="0.8"/>
            <path className="component" d="M 0,0 L 50,0 L 60, -20 L 80, -20 L 90,0 L 100,0 M 60,-20 L 60,-40 L 80,-40 L 80,-20 M 25, 0 l -15, 30 l 30,0 Z" />
            <text x="50" y="50" className="component-text font-bold text-lg">TG1</text>
             <path d="M-20, -50 h-10 v100 h10" className="pipe pipe-gas" />
             <path d="M-20, 70 h-10 v-20 h10" className="pipe pipe-water" />
             <path d="M100, -30 h10 v-70 h80" className="pipe pipe-steam-hp" />
             <path d="M100, 30 h10 v70 h80" className="pipe pipe-steam-bp" />

             <text x="-30" y="-40" className="value-text">507°C</text>
             <text x="130" y="-30" className="value-text text-red-500">Hors Ligne</text>
          </g>
          
          {/* TG2 Section (Right) */}
          <g transform="translate(650, 250)" className="clickable" onClick={() => handleSystemClick(tg2Data)}>
            <rect x="-40" y="-100" width="180" height="200" rx="8" ry="8" fill="hsl(var(--card))" stroke="hsl(var(--muted-foreground))" strokeWidth="1" fill-opacity="0.8" />
            <path className="component" d="M 0,0 L 50,0 L 60, -20 L 80, -20 L 90,0 L 100,0 M 60,-20 L 60,-40 L 80,-40 L 80,-20 M 25, 0 l -15, 30 l 30,0 Z" transform="translate(100,0) scale(-1,1)"/>
             <text x="50" y="50" className="component-text font-bold text-lg">TG2</text>
            <path d="M120, -50 h10 v100 h-10" className="pipe pipe-gas" />
            <path d="M120, 70 h10 v-20 h-10" className="pipe pipe-water" />
            <path d="M-10, -30 h-10 v-70 h-80" className="pipe pipe-steam-hp" />
            <path d="M-10, 30 h-10 v70 h-80" className="pipe pipe-steam-bp" />
             <text x="-30" y="-40" className="value-text">511°C</text>
          </g>

          {/* Center (TV) Section */}
          <g transform="translate(400, 280)">
             <path className="component" d="M -50,-30 L 50,-30 L 50, -50 L 80,-50 L 80, -10 L 50, -10 L 50,10 L 80,10 L 80, 50 L 50, 50 L 50,30 L -50,30 Z" />
             <text x="0" y="0" className="component-text font-bold text-lg">TV</text>
             <text x="0" y="-60" className="value-text">96.5 mBA</text>
          </g>
          
           {/* Steam/Water Drum */}
            <g transform="translate(400, 100)">
                <rect x="-100" y="-20" width="200" height="40" rx="20" className="component" />
                <text x="0" y="5" className="component-text font-bold">BALLON VAPEUR</text>
                <text x="0" y="-30" className="value-text">424 T/H</text>
                <text x="0" y="35" className="value-text">1.21 BAR</text>
            </g>

            {/* Piping */}
            <path d="M 240,100 v80" className="pipe pipe-water" />
            <path d="M 560,100 v80" className="pipe pipe-water" />
            <path d="M 240,180 h110" className="pipe pipe-water" />
            <path d="M 560,180 h-110" className="pipe pipe-water" />
            <path d="M 200, 30 h350" className="pipe pipe-steam-bp" />
            <path d="M 200, 100 h-100" className="pipe pipe-steam-hp" />
            <path d="M 600, 100 h100" className="pipe pipe-steam-hp" />
            
        </svg>
        <SystemDetailDrawer open={isDrawerOpen} onOpenChange={setDrawerOpen} system={selectedSystem} />
      </CardContent>
    </Card>
  );
}
