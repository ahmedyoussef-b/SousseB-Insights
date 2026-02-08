
'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ClipboardCheck, ArrowRight, Wrench, Shield, Play, Factory, ChevronRight } from "lucide-react";

import { getProcedures } from '../../lib/procedures-service';
import type { Procedure } from '@/types/db';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';

const categoryIcons: Record<string, React.ElementType> = {
    "Démarrage et Opérations": Play,
    "Arrêt et Maintenance": Wrench,
    "Analyse et Sécurité": Shield,
    "Auxiliaires": Factory,
};

export default function ProceduresPage() {
    const procedures = getProcedures();

    const groupedProcedures = useMemo(() => {
        return procedures.reduce((acc, proc) => {
            const category = proc.category || 'Autres';
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(proc);
            return acc;
        }, {} as Record<string, Procedure[]>);
    }, [procedures]);
    
    const categories = Object.keys(groupedProcedures);

    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ClipboardCheck />
                        Procédures Disponibles
                    </CardTitle>
                    <CardDescription>
                        Sélectionnez une procédure pour commencer le guidage interactif.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {procedures.length > 0 ? (
                        <Accordion type="multiple" defaultValue={categories} className="space-y-4">
                            {categories.map(category => {
                                const procs = groupedProcedures[category];
                                const Icon = categoryIcons[category] || ClipboardCheck;
                                return (
                                    <Card key={category}>
                                        <AccordionItem value={category} className="border-b-0">
                                            <AccordionTrigger className="p-6 hover:no-underline">
                                                <div className="text-left flex-1">
                                                    <CardTitle className="flex items-center gap-3">
                                                        <Icon className="h-6 w-6 text-primary"/>
                                                        {category}
                                                    </CardTitle>
                                                </div>
                                            </AccordionTrigger>
                                            <AccordionContent className="px-4 pb-2 pt-2">
                                                <div className="flex flex-col gap-1">
                                                    {procs.map(proc => (
                                                        <Button asChild variant="ghost" className="h-auto justify-start p-3 text-left" key={proc.id}>
                                                            <Link href={`/procedures/${proc.id}`}>
                                                                <div className="flex-1">
                                                                    <p className="font-medium">{proc.name}</p>
                                                                    <p className="text-sm text-muted-foreground">{proc.description}</p>
                                                                </div>
                                                                <ChevronRight className="h-5 w-5 text-muted-foreground" />
                                                            </Link>
                                                        </Button>
                                                    ))}
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Card>
                                )
                            })}
                        </Accordion>
                    ) : (
                        <div className="flex h-[200px] items-center justify-center rounded-lg border-2 border-dashed border-border p-4">
                            <p className="text-center text-muted-foreground">
                                Aucune procédure n'est actuellement disponible.
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
