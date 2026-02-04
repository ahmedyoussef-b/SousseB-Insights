import { SystemStatusCard, RecentActivityCard } from '@/components/dashboard/cards';
import { CommandBar } from '@/components/dashboard/command-bar';
import { Card, CardContent } from '@/components/ui/card';
import { HmiView } from '@/components/dashboard/hmi-view';
import { ActionsCard } from '@/components/dashboard/actions-card';

export default function Home() {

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
        
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-8">
            <HmiView />
          </div>
          <div className="col-span-12 lg:col-span-4 space-y-4">
            <div>
              <h3 className="text-lg font-semibold font-headline mb-2">Actions Rapides</h3>
              <ActionsCard />
            </div>
             <Card>
                <CardContent className="p-4">
                    <SystemStatusCard />
                </CardContent>
            </Card>
             <Card>
                 <CardContent className="p-4">
                    <RecentActivityCard />
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
