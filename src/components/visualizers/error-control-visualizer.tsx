'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlayCircle } from 'lucide-react';
import { AIAssistant } from '../shared/ai-assistant';


export function ErrorControlVisualizer() {
  return (
    <Tabs defaultValue="detection">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="detection">Error Detection</TabsTrigger>
        <TabsTrigger value="arq">ARQ Protocols</TabsTrigger>
      </TabsList>
      <TabsContent value="detection">
        <Card>
          <CardHeader>
            <CardTitle>Error Detection Codes</CardTitle>
            <CardDescription>
              Explore how parity checks, checksums, and CRC work to detect bit errors.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center items-center h-60 bg-muted rounded-md border-2 border-dashed">
                <p className="text-muted-foreground">Interactive area: Coming Soon</p>
            </div>
            <div className="flex items-center gap-2">
              <Button disabled>
                  <PlayCircle className="mr-2 h-4 w-4" /> Start Simulation
              </Button>
              <AIAssistant activityType="simulation" topic="Error Detection Codes" performanceMetrics="User is viewing the error detection simulation." />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="arq">
        <Card>
          <CardHeader>
            <CardTitle>Automatic Repeat Request (ARQ)</CardTitle>
            <CardDescription>
              Simulate Stop-and-Wait, Go-Back-N, and Selective Repeat protocols to understand how they handle lost or corrupted packets.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center items-center h-60 bg-muted rounded-md border-2 border-dashed">
                <p className="text-muted-foreground">Animation area: Coming Soon</p>
            </div>
            <div className="flex items-center gap-2">
              <Button disabled>
                  <PlayCircle className="mr-2 h-4 w-4" /> Start Simulation
              </Button>
               <AIAssistant activityType="simulation" topic="ARQ Protocols" performanceMetrics="User is viewing the ARQ protocols simulation." />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
