'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlayCircle } from 'lucide-react';
import { AIAssistant } from '../shared/ai-assistant';

export function TcpIpVisualizer() {
  return (
    <Tabs defaultValue="handshake">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="handshake">3-Way Handshake</TabsTrigger>
        <TabsTrigger value="transfer">Data Transfer</TabsTrigger>
        <TabsTrigger value="udp">UDP</TabsTrigger>
      </TabsList>
      <TabsContent value="handshake">
        <Card>
          <CardHeader>
            <CardTitle>TCP 3-Way Handshake</CardTitle>
            <CardDescription>This simulation demonstrates the three steps (SYN, SYN-ACK, ACK) required to establish a TCP connection.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center items-center h-60 bg-muted rounded-md border-2 border-dashed">
                <p className="text-muted-foreground">Animation area: Coming Soon</p>
            </div>
            <div className="flex items-center gap-2">
              <Button disabled>
                  <PlayCircle className="mr-2 h-4 w-4" /> Start Simulation
              </Button>
              <AIAssistant activityType="simulation" topic="TCP 3-Way Handshake" performanceMetrics="User is viewing the TCP 3-Way Handshake simulation." />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="transfer">
        <Card>
          <CardHeader>
            <CardTitle>TCP Data Transfer (Sliding Window)</CardTitle>
            <CardDescription>Visualize how TCP uses a sliding window for reliable, ordered data delivery, and handles packet loss.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center items-center h-60 bg-muted rounded-md border-2 border-dashed">
                <p className="text-muted-foreground">Animation area: Coming Soon</p>
            </div>
            <div className="flex items-center gap-2">
              <Button disabled>
                  <PlayCircle className="mr-2 h-4 w-4" /> Start Simulation
              </Button>
              <AIAssistant activityType="simulation" topic="TCP Sliding Window" performanceMetrics="User is viewing the TCP Sliding Window simulation." />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="udp">
        <Card>
          <CardHeader>
            <CardTitle>UDP Data Transfer</CardTitle>
            <CardDescription>See how UDP sends datagrams without establishing a connection, highlighting its speed and unreliability.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex justify-center items-center h-60 bg-muted rounded-md border-2 border-dashed">
                <p className="text-muted-foreground">Animation area: Coming Soon</p>
            </div>
            <div className="flex items-center gap-2">
              <Button disabled>
                  <PlayCircle className="mr-2 h-4 w-4" /> Start Simulation
              </Button>
              <AIAssistant activityType="simulation" topic="UDP Protocol" performanceMetrics="User is viewing the UDP Protocol simulation." />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
