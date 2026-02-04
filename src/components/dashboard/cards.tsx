"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckCircle2, XCircle, Wrench, Shield } from "lucide-react";
import { recentActivities, type Activity, plantZones } from "@/lib/data";
import { Button } from "@/components/ui/button";

const statusIcons: Record<string, React.ReactNode> = {
  "Opérationnel": <CheckCircle2 className="text-green-500" />,
  "En Maintenance": <Wrench className="text-yellow-500" />,
  "Hors Ligne": <XCircle className="text-red-500" />,
};

const criticalityColors: Record<Activity['criticality'], string> = {
    LOW: "border-transparent bg-gray-500 text-white",
    MEDIUM: "border-transparent bg-yellow-500 text-black",
    HIGH: "border-transparent bg-orange-600 text-white",
    CRITICAL: "border-transparent bg-red-700 text-white animate-pulse",
};


export function SystemStatusCard() {
    const equipmentStatus: {[key: string]: "Opérationnel" | "En Maintenance" | "Hors Ligne"} = {
        "TG1": "Opérationnel",
        "Compresseur CR1": "Opérationnel",
        "Système de combustion": "Opérationnel",
        "TG2": "Hors Ligne",
        "Compresseur CR2": "Hors Ligne",
        "TV": "En Maintenance",
        "Générateur de vapeur": "En Maintenance",
        "Système de refroidissement": "Opérationnel",
        "TG": "Opérationnel"
    };

    const getEquipmentStatus = (equipmentName: string): "Opérationnel" | "En Maintenance" | "Hors Ligne" => {
        return equipmentStatus[equipmentName] || 'Opérationnel';
    };

    return (
        <div>
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="text-lg font-semibold font-headline">État du système par Zone</h3>
                    <p className="text-sm text-muted-foreground">Statut en temps réel des équipements critiques.</p>
                </div>
                <Badge variant="outline" className="text-orange-600 border-orange-600">
                    <Shield className="mr-2 h-4 w-4" />
                    Alerte
                </Badge>
            </div>
            <Separator className="my-3" />
            <Accordion type="multiple" className="w-full" defaultValue={['B1', 'B2']}>
                {plantZones
                    .filter(zone => zone.equipment.length > 0)
                    .map(zone => (
                    <AccordionItem value={zone.id} key={zone.id}>
                        <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-center gap-3">
                               <span className="font-semibold">{zone.label}</span>
                               <span className="text-sm text-muted-foreground font-normal truncate">{zone.description}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                           <div className="space-y-3 pt-2 pl-2">
                                {zone.equipment.map(equip => {
                                    const status = getEquipmentStatus(equip);
                                    return (
                                        <div key={equip} className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                {statusIcons[status]}
                                                <span className="font-medium">{equip}</span>
                                            </div>
                                            <Badge variant={status === 'Hors Ligne' ? 'destructive' : status === 'En Maintenance' ? 'default' : 'outline'} className={`text-xs ${status === 'En Maintenance' ? 'bg-yellow-500 text-black' : ''}`}>
                                                {status}
                                            </Badge>
                                        </div>
                                    )
                                })}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
}

export function RecentActivityCard() {
    return (
        <div>
            <h3 className="text-lg font-semibold font-headline">Activité Récente</h3>
            <p className="text-sm text-muted-foreground">Derniers événements enregistrés dans le journal.</p>
            <Separator className="my-3" />
            <div className="space-y-2">
                {recentActivities.slice(0, 5).map(activity => (
                    <div key={activity.id} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 truncate">
                           <Badge variant="secondary" className={criticalityColors[activity.criticality]}>
                                {activity.criticality.charAt(0)}
                           </Badge>
                           <p className="truncate" title={activity.description}>{activity.description}</p>
                        </div>
                        <time className="text-muted-foreground text-xs shrink-0 ml-2">{new Date(activity.timestamp).toLocaleTimeString('fr-FR')}</time>
                    </div>
                ))}
            </div>
             <Button variant="link" className="p-0 h-auto mt-2 text-sm">
                <Link href="/journal">Voir tout le journal</Link>
            </Button>
        </div>
    );
}
