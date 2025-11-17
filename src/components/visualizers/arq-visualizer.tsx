'use client';

import { useState, useEffect, useCallback } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Package, Timer, Check, X, ArrowRight } from 'lucide-react';
import { AIAssistant } from '../shared/ai-assistant';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

type PacketState = 'idle' | 'sending' | 'waiting' | 'acked' | 'timeout' | 'lost';
type PacketType = 'data' | 'ack';
type Scenario = 'success' | 'packet-loss' | 'ack-loss';

interface Packet {
  type: PacketType;
  seq: number;
  state: PacketState;
  direction: 'client-to-server' | 'server-to-client';
}

function StopAndWaitVisualizer() {
  const [packet, setPacket] = useState<Packet | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [log, setLog] = useState<string>('Ready to start.');
  const [scenario, setScenario] = useState<Scenario>('success');
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);

  const resetAnimation = useCallback(() => {
    setIsAnimating(false);
    setPacket(null);
    setLog('Ready to start.');
    if (timer) clearTimeout(timer);
    setTimer(null);
  }, [timer]);

  const runStep = (currentPacket: Packet | null) => {
    if (!isAnimating && currentPacket === null) {
        setIsAnimating(true);
    }
    
    // Start by sending data packet
    if (currentPacket === null) {
      setLog('Client sending DATA 0 to Server.');
      setPacket({ type: 'data', seq: 0, state: 'sending', direction: 'client-to-server' });
      return;
    }

    switch (currentPacket.state) {
      case 'sending':
        if (currentPacket.type === 'data') {
          if (scenario === 'packet-loss') {
            setLog('DATA 0 was lost in transit!');
            setPacket({ ...currentPacket, state: 'lost' });
          } else {
            setLog('Server received DATA 0. Preparing to send ACK 0.');
            setPacket({ ...currentPacket, state: 'waiting' });
          }
        } else { // ACK
           if (scenario === 'ack-loss') {
            setLog('ACK 0 was lost in transit!');
            setPacket({ ...currentPacket, state: 'lost' });
          } else {
            setLog('Client received ACK 0. Transmission successful!');
            setPacket({ ...currentPacket, state: 'acked' });
          }
        }
        break;
      
      case 'waiting':
        if (currentPacket.type === 'data') {
          setLog('Server sending ACK 0 to Client.');
          setPacket({ type: 'ack', seq: 0, state: 'sending', direction: 'server-to-client' });
        } else { // ACK - this state shouldn't happen for ACK
            resetAnimation();
        }
        break;

      case 'lost':
        setLog('Timeout occurred at Client. Resending DATA 0.');
        setPacket({ ...currentPacket, type: 'data', state: 'sending', direction: 'client-to-server' });
        break;

      case 'acked':
        setLog('Simulation finished. Reset to start again.');
        setIsAnimating(false);
        break;
    }
  };

  useEffect(() => {
    if (isAnimating) {
        const stepTimer = setTimeout(() => runStep(packet), 2000);
        return () => clearTimeout(stepTimer);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAnimating, packet, scenario]);

  const toggleAnimation = () => {
    if(packet?.state === 'acked') {
      resetAnimation();
      setTimeout(() => setIsAnimating(true), 100);
    } else {
        setIsAnimating(!isAnimating);
    }
  };
  
  const simulationData = `Scenario: ${scenario}, Packet State: ${packet?.state}, Log: ${log}`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Stop-and-Wait ARQ</CardTitle>
        <CardDescription>
          The sender sends one frame at a time and waits for an acknowledgment (ACK) before sending the next one.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-2">
            <Label>Scenario</Label>
            <Select value={scenario} onValueChange={(v: Scenario) => setScenario(v)} disabled={isAnimating}>
              <SelectTrigger className="w-full md:w-1/2">
                <SelectValue placeholder="Select a scenario" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="success">Successful Transmission</SelectItem>
                <SelectItem value="packet-loss">Data Packet Loss</SelectItem>
                <SelectItem value="ack-loss">ACK Packet Loss</SelectItem>
              </SelectContent>
            </Select>
        </div>
      
        <div className="relative flex justify-between items-center h-48 bg-muted rounded-md p-8 overflow-hidden">
          {/* Client */}
          <div className="flex flex-col items-center gap-2 z-10">
            <div className="text-center">
                <Package className="w-12 h-12 mx-auto" />
                <span className="font-semibold">Client</span>
            </div>
            {packet?.state === 'waiting' && <Timer className="w-6 h-6 text-primary animate-spin" />}
          </div>

          {/* Server */}
          <div className="flex flex-col items-center gap-2 z-10">
            <div className="text-center">
                <Check className="w-12 h-12 mx-auto" />
                <span className="font-semibold">Server</span>
            </div>
          </div>
          
          {/* Packet */}
          {packet && packet.state !== 'lost' && packet.state !== 'acked' && (
             <div
              className={cn(
                'absolute top-1/2 -translate-y-1/2 flex items-center gap-2 p-2 rounded-lg bg-card border shadow-md transition-all duration-1000 ease-in-out',
                packet.direction === 'client-to-server' ? 'left-[120px]' : 'right-[120px]',
                packet.state === 'sending' && (packet.direction === 'client-to-server' ? 'left-[calc(100%-180px)]' : 'right-[calc(100%-180px)]')
              )}
            >
              {packet.type === 'data' ? <Package className="w-5 h-5 text-blue-500" /> : <Check className="w-5 h-5 text-green-500" />}
              <p className="font-bold">{packet.type === 'data' ? 'DATA' : 'ACK'} {packet.seq}</p>
            </div>
          )}

          {/* Lost Packet Indicator */}
          {packet && packet.state === 'lost' && (
              <X className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-destructive animate-ping" />
          )}

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3">
             <ArrowRight className={cn(
                'w-full h-8 text-muted-foreground/30 transition-opacity',
                packet?.state === 'sending' ? 'opacity-100' : 'opacity-0'
             )} />
          </div>

        </div>

        <div className="p-4 border rounded-lg min-h-[6rem] text-center">
          <p className="font-medium">{log}</p>
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={toggleAnimation}>
            {isAnimating ? <Pause className="mr-2" /> : <Play className="mr-2" />}
            {isAnimating ? 'Pause' : packet?.state === 'acked' ? 'Replay' : 'Play'}
          </Button>
          <Button onClick={resetAnimation} variant="outline">
            <RotateCcw className="mr-2" /> Reset
          </Button>
          <AIAssistant
            activityType="simulation"
            topic={`Stop-and-Wait ARQ Protocol`}
            simulationData={simulationData}
            performanceMetrics={`User is viewing the Stop-and-Wait ARQ simulation for the "${scenario}" scenario.`}
          />
        </div>
      </CardContent>
    </Card>
  );
}

export function ArqProtocolVisualizer() {
  return (
    <Tabs defaultValue="stop-and-wait">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="stop-and-wait">Stop-and-Wait</TabsTrigger>
        <TabsTrigger value="go-back-n" disabled>Go-Back-N</TabsTrigger>
        <TabsTrigger value="selective-repeat" disabled>Selective Repeat</TabsTrigger>
      </TabsList>
      <TabsContent value="stop-and-wait">
        <StopAndWaitVisualizer />
      </TabsContent>
      <TabsContent value="go-back-n">
        <Card>
          <CardHeader>
            <CardTitle>Go-Back-N ARQ</CardTitle>
            <CardDescription>
              The sender can transmit several frames before needing to receive an acknowledgment.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-60 flex justify-center items-center bg-muted rounded-md border-2 border-dashed">
             <p className="text-muted-foreground">Coming Soon</p>
          </CardContent>
        </Card>
      </TabsContent>
       <TabsContent value="selective-repeat">
        <Card>
          <CardHeader>
            <CardTitle>Selective Repeat ARQ</CardTitle>
            <CardDescription>
              The sender can also transmit several frames, but the receiver only rejects the specific frames that are lost or damaged.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-60 flex justify-center items-center bg-muted rounded-md border-2 border-dashed">
             <p className="text-muted-foreground">Coming Soon</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
