
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Folder } from 'lucide-react';
import { plantZones } from '@/lib/data';

import a0Data from '@/master-data/zones/A0.json';
import b0Data from '@/master-data/zones/B0.json';
import b1Data from '@/master-data/zones/B1.json';
import b2Data from '@/master-data/zones/B2.json';
import b3Data from '@/master-data/zones/B3.json';
import tg1Data from '@/master-data/zones/TG1.json';
import tg2Data from '@/master-data/zones/TG2.json';

const zoneData: Record<string, any[]> = {
  A0: a0Data,
  B0: b0Data,
  B1: b1Data,
  B2: b2Data,
  B3: b3Data,
  TG1: tg1Data.filter(item => item.parentId === 'TG1'),
  TG2: tg2Data.filter(item => item.parentId === 'TG2'),
};

const EquipmentList = ({ items, zoneId }: { items: any[]; zoneId: string }) => {
  if (!items || items.length === 0) {
    return <p className="text-muted-foreground px-4 py-2">Aucun système détaillé n'est défini pour cette zone.</p>;
  }
  
  const isTgZone = zoneId.startsWith('TG');

  return (
    <div className="space-y-1 border-l-2 border-primary/20 ml-5 pl-4 py-2">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-3 p-2 rounded-md hover:bg-accent/50">
          <Folder className="h-5 w-5 text-primary/70 shrink-0" />
          <div className="flex-1">
            <p className="font-medium">{isTgZone ? item.name : item.label_fr}</p>
            <p className="text-xs text-muted-foreground font-code">{isTgZone ? item.externalId : item.external_id}</p>
          </div>
          <Badge variant="outline" className="font-mono text-xs uppercase">{isTgZone && item.type ? item.type.replace('_', ' ') : item.type}</Badge>
        </div>
      ))}
    </div>
  );
};

export default function EquipmentPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <header className="flex items-center justify-between space-y-2 mb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline">Référentiel Équipements</h2>
          <p className="text-muted-foreground">
            Explorez la hiérarchie des systèmes et équipements de la centrale.
          </p>
        </div>
      </header>
      
      <Card>
        <CardContent className="p-4 md:p-6">
          <Accordion type="multiple" className="w-full space-y-2">
            {plantZones.map((zone) => {
              const items = zoneData[zone.id as keyof typeof zoneData] || [];

              return (
                <AccordionItem value={zone.id} key={zone.id} className="border-b-0">
                  <AccordionTrigger className="hover:no-underline p-3 bg-card rounded-md hover:bg-muted/50 border data-[state=open]:bg-muted/50 data-[state=open]:border-primary/50">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-lg">{zone.label}</span>
                      <span className="text-sm text-muted-foreground font-normal truncate">{zone.description}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-1">
                    <EquipmentList items={items} zoneId={zone.id} />
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
