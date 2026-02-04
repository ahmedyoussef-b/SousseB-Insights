
import Image from 'next/image';
import { headers } from 'next/headers';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ListTree, GalleryHorizontal } from 'lucide-react';
import groupesData from '@/master-data/Groupes.json';
import b0Data from '@/master-data/B0.json';
import b1Data from '@/master-data/B1.json';
import b2Data from '@/master-data/B2.json';
import b3Data from '@/master-data/B3.json';

type Organ = {
  external_id: string;
  label_fr: string;
  type?: string;
};

const allOrgansData: Record<string, Organ[]> = {
  B0: b0Data,
  B1: b1Data,
  B2: b2Data,
  B3: b3Data,
};

const getOrgansForSynoptic = (synopticId: string): Organ[] => {
  const prefix = synopticId.substring(0, 2).toUpperCase();
  return allOrgansData[prefix] || [];
};

export default function SynopticsPage() {
  headers();
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <header className="flex items-center justify-between space-y-2 mb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-2">
            <GalleryHorizontal />
            Vues Synoptiques
          </h2>
          <p className="text-muted-foreground">
            Explorez les schémas des circuits et les organes associés.
          </p>
        </div>
      </header>

      <Accordion type="multiple" className="w-full space-y-4">
        {groupesData.map((group) => (
          <Card key={group.external_id}>
            <AccordionItem value={group.external_id} className="border-b-0">
              <AccordionTrigger className="p-4 text-left hover:no-underline rounded-t-lg data-[state=open]:rounded-b-none data-[state=open]:bg-muted/50">
                <h3 className="text-lg font-semibold">{group.label_fr}</h3>
              </AccordionTrigger>
              <AccordionContent className="p-4">
                <Accordion type="single" collapsible className="w-full space-y-2">
                  {group.children.map((synoptic) => {
                    const organs = getOrgansForSynoptic(synoptic.id);
                    const imagePath = `/${synoptic.id}.png`;

                    return (
                      <AccordionItem value={synoptic.id} key={synoptic.id} className="border rounded-lg">
                        <AccordionTrigger className="p-3 hover:no-underline">
                          <span className="font-medium">{synoptic.label.replace(':', '').trim()} ({synoptic.id})</span>
                        </AccordionTrigger>
                        <AccordionContent className="p-4 border-t">
                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-semibold mb-2">Schéma du circuit</h4>
                              <div className="bg-muted rounded-md overflow-hidden border">
                                <Image
                                  key={imagePath}
                                  src={imagePath}
                                  alt={`Schéma pour ${synoptic.id}`}
                                  width={800}
                                  height={450}
                                  className="object-contain w-full h-auto"
                                  data-ai-hint="synoptic diagram"
                                />
                              </div>
                            </div>
                            <div>
                              <h4 className="font-semibold mb-2 flex items-center gap-2"><ListTree className="h-5 w-5" /> Organes du circuit</h4>
                              {organs.length > 0 ? (
                                <Card className="max-h-96 overflow-y-auto">
                                  <CardContent className="p-2 space-y-1">
                                    {organs.map(organ => (
                                      <div key={organ.external_id} className="flex justify-between items-center p-2 rounded-md hover:bg-accent/50">
                                        <div>
                                            <p className="text-sm font-medium">{organ.label_fr}</p>
                                            <p className="text-xs text-muted-foreground font-code">{organ.external_id}</p>
                                        </div>
                                        {organ.type && <Badge variant="outline">{organ.type}</Badge>}
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>
                              ) : (
                                <p className="text-sm text-muted-foreground italic">Aucun organe détaillé trouvé pour ce circuit.</p>
                              )}
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </AccordionContent>
            </AccordionItem>
          </Card>
        ))}
      </Accordion>
    </div>
  );
}
