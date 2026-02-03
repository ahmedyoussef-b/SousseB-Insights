"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, XCircle, Wrench, Camera, TriangleAlert, Shield, Server, Zap } from "lucide-react";
import { recentActivities, type Activity } from "@/lib/data";
import { PhotoAnalysisDialog } from "./photo-analysis-dialog";

const statusIcons = {
  Opérationnel: <CheckCircle2 className="text-green-500" />,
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
    const statuses = [
        { name: "Turbine à Gaz 1 (TG1)", status: "Opérationnel" },
        { name: "Turbine à Gaz 2 (TG2)", status: "Opérationnel" },
        { name: "Turbine à Vapeur (TV)", status: "En Maintenance" },
        { name: "Chaudière 1 (CR1)", status: "Opérationnel" },
        { name: "Chaudière 2 (CR2)", status: "Hors Ligne" },
    ];

    return (
        <div>
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="text-lg font-semibold font-headline">État du système</h3>
                    <p className="text-sm text-muted-foreground">Statut en temps réel des équipements critiques.</p>
                </div>
                <Badge variant="outline" className="text-green-600 border-green-600">
                    <Shield className="mr-2 h-4 w-4" />
                    Nominal
                </Badge>
            </div>
            <Separator className="my-3" />
            <div className="space-y-3">
                {statuses.map(item => (
                    <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                             {(statusIcons as any)[item.status]}
                            <span className="font-medium">{item.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{item.status}</span>
                    </div>
                ))}
            </div>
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
        </div>
    );
}

export function QuickActionsCard() {
    const [isPhotoAnalysisOpen, setPhotoAnalysisOpen] = useState(false);

    return (
        <>
            <div>
                <h3 className="text-lg font-semibold font-headline">Actions Rapides</h3>
                <p className="text-sm text-muted-foreground">Raccourcis pour les opérations courantes.</p>
                <Separator className="my-3" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Button variant="outline" onClick={() => setPhotoAnalysisOpen(true)}>
                        <Camera className="mr-2 h-4 w-4" />
                        Analyser une Photo
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/emergency">
                        <TriangleAlert className="mr-2 h-4 w-4" />
                        Signaler un Trip
                      </Link>
                    </Button>
                    <Button variant="outline">
                        <Server className="mr-2 h-4 w-4" />
                        Explorer les Actifs
                    </Button>
                    <Button variant="outline">
                        <Zap className="mr-2 h-4 w-4" />
                        Lancer une Procédure
                    </Button>
                </div>
            </div>
            <PhotoAnalysisDialog open={isPhotoAnalysisOpen} onOpenChange={setPhotoAnalysisOpen} />
        </>
    );
}
