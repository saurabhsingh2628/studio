'use client';

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, ArrowRight, Server, Computer, Mail } from 'lucide-react';
import { AIAssistant } from '../shared/ai-assistant';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const handshakeSteps = [
  {
    name: 'Closed',
    description: 'The client is ready to start a new connection.',
    packet: null,
    clientState: 'CLOSED',
    serverState: 'LISTEN',
  },
  {
    name: 'SYN Sent',
    description: 'Client sends a SYN (synchronize) packet to the server to initiate a connection.',
    packet: { type: 'SYN', from: 'client', to: 'server' },
    clientState: 'SYN-SENT',
    serverState: 'LISTEN',
  },
  {
    name: 'SYN-ACK Received',
    description: 'Server receives the SYN, and responds with a SYN-ACK (synchronize-acknowledge) packet.',
    packet: { type: 'SYN-ACK', from: 'server', to: 'client' },
    clientState: 'SYN-SENT',
    serverState: 'SYN-RECEIVED',
  },
  {
    name: 'Established (ACK Sent)',
    description: 'Client receives the SYN-ACK and sends an ACK (acknowledge) packet back to the server.',
    packet: { type: 'ACK', from: 'client', to: 'server' },
    clientState: 'ESTABLISHED',
    serverState: 'SYN-RECEIVED',
  },
  {
    name: 'Connection Established',
    description: 'The server receives the ACK. The TCP connection is now established and ready for data transfer.',
    packet: null,
    clientState: 'ESTABLISHED',
    serverState: 'ESTABLISHED',
  },
];


function HandshakeVisualizer() {
  const [step, setStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentStep = handshakeSteps[step];
  const isPacketMoving = isAnimating && currentStep.packet !== null;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAnimating && step < handshakeSteps.length - 1) {
      timer = setTimeout(() => {
        setStep(step + 1);
      }, 2000);
    } else if (isAnimating && step >= handshakeSteps.length - 1) {
      setIsAnimating(false);
    }
    return () => clearTimeout(timer);
  }, [isAnimating, step]);

  const toggleAnimation = () => {
    if (step >= handshakeSteps.length - 1) {
       resetAnimation();
       setTimeout(() => setIsAnimating(true), 100);
    } else {
        setIsAnimating(!isAnimating);
    }
  };
  const resetAnimation = () => {
    setIsAnimating(false);
    setStep(0);
  };

  const simulationData = `Current step: ${step}, State: ${currentStep.name}, Client: ${currentStep.clientState}, Server: ${currentStep.serverState}`;


  return (
    <Card>
      <CardHeader>
        <CardTitle>TCP 3-Way Handshake</CardTitle>
        <CardDescription>This simulation demonstrates the three steps (SYN, SYN-ACK, ACK) required to establish a TCP connection.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative flex justify-between items-center h-60 bg-muted rounded-md p-8 overflow-hidden">
          {/* Client */}
          <div className="flex flex-col items-center gap-2">
            <Computer className="w-12 h-12" />
            <span className="font-semibold">Client</span>
            <Badge variant={currentStep.clientState === 'ESTABLISHED' ? 'default' : 'secondary'}>{currentStep.clientState}</Badge>
          </div>

          {/* Server */}
          <div className="flex flex-col items-center gap-2">
            <Server className="w-12 h-12" />
            <span className="font-semibold">Server</span>
            <Badge variant={currentStep.serverState === 'ESTABLISHED' ? 'default' : 'secondary'}>{currentStep.serverState}</Badge>
          </div>

          {/* Packet */}
          {currentStep.packet && (
            <div
              className={cn(
                'absolute top-1/2 -translate-y-1/2 flex items-center gap-2 p-2 rounded-lg bg-card border shadow-md transition-all duration-1000 ease-in-out',
                currentStep.packet.from === 'client' ? 'left-[100px]' : 'right-[100px]',
                isPacketMoving && (currentStep.packet.from === 'client' ? 'left-[calc(100%-180px)]' : 'right-[calc(100%-180px)]')
              )}
            >
              <Mail className="w-5 h-5 text-primary" />
              <div className="text-sm">
                <p className="font-bold">{currentStep.packet.type}</p>
                <p className="text-xs">seq: {Math.floor(Math.random() * 1000)}, ack: {Math.floor(Math.random() * 1000)}</p>
              </div>
            </div>
          )}

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3">
             <ArrowRight className={cn(
                'w-full h-8 text-muted-foreground/30 transition-opacity',
                isPacketMoving ? 'opacity-100' : 'opacity-0'
             )} />
          </div>
        </div>

        <div className="p-4 border rounded-lg min-h-[6rem] text-center">
            <p className="font-medium">{currentStep.name}</p>
            <p className="text-muted-foreground">{currentStep.description}</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button onClick={toggleAnimation}>
            {isAnimating ? <Pause className="mr-2" /> : <Play className="mr-2" />}
            {isAnimating ? 'Pause' : step >= handshakeSteps.length-1 ? 'Replay' : 'Play'}
          </Button>
          <Button onClick={resetAnimation} variant="outline">
            <RotateCcw className="mr-2" /> Reset
          </Button>
          <AIAssistant 
            activityType="simulation" 
            topic={`TCP 3-Way Handshake - ${currentStep.name}`}
            simulationData={simulationData}
            performanceMetrics={`Viewing step ${step+1} of the handshake.`}
            />
        </div>
      </CardContent>
    </Card>
  );
}


export function TcpIpVisualizer() {
  return (
    <Tabs defaultValue="handshake">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="handshake">3-Way Handshake</TabsTrigger>
        <TabsTrigger value="transfer">Data Transfer</TabsTrigger>
        <TabsTrigger value="udp">UDP</TabsTrigger>
      </TabsList>
      <TabsContent value="handshake">
        <HandshakeVisualizer />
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
                  <Play className="mr-2 h-4 w-4" /> Start Simulation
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
                  <Play className="mr-2 h-4 w-4" /> Start Simulation
              </Button>
              <AIAssistant activityType="simulation" topic="UDP Protocol" performanceMetrics="User is viewing the UDP Protocol simulation." />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
