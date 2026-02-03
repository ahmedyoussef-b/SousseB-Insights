import { SystemStatusCard, RecentActivityCard, QuickActionsCard } from '@/components/dashboard/cards';
import { CommandBar } from '@/components/dashboard/command-bar';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'power-plant-1');

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline">Tableau de bord Sousse B</h2>
          <p className="text-muted-foreground">Vue d'ensemble du système et actions rapides.</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <CommandBar />
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-full lg:col-span-4">
                <CardContent className="p-4">
                    <SystemStatusCard />
                </CardContent>
            </Card>
            <Card className="col-span-full lg:col-span-3">
                 <CardContent className="p-4">
                    <RecentActivityCard />
                </CardContent>
            </Card>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
           <Card>
                <CardContent className="p-4">
                    <QuickActionsCard />
                </CardContent>
           </Card>
            <Card className="relative overflow-hidden">
                {heroImage && (
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={heroImage.imageHint}
                    />
                )}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                 <CardContent className="relative flex h-full flex-col justify-end p-4">
                    <h3 className="text-lg font-semibold text-white font-headline">Centre de contrôle</h3>
                    <p className="text-sm text-white/80">Visualisation en direct et surveillance des actifs.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
