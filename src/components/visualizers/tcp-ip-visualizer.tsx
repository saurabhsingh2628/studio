'use client';

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, ArrowRight, Server, Computer, Mail, Check, AlertTriangle, Package, XCircle } from 'lucide-react';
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
  const performanceMetrics = `User is viewing the TCP 3-Way Handshake simulation, currently at the "${currentStep.name}" step.`;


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
            topic={`TCP 3-Way Handshake`}
            simulationData={simulationData}
            performanceMetrics={performanceMetrics}
            />
        </div>
      </CardContent>
    </Card>
  );
}

const TOTAL_PACKETS = 12;
const WINDOW_SIZE = 4;

type PacketStatus = 'unsent' | 'sent' | 'acked';

function SlidingWindowVisualizer() {
  const [packets, setPackets] = useState<PacketStatus[]>(Array(TOTAL_PACKETS).fill('unsent'));
  const [windowStart, setWindowStart] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [info, setInfo] = useState('Ready to start simulation.');

  const resetAnimation = () => {
    setIsAnimating(false);
    setPackets(Array(TOTAL_PACKETS).fill('unsent'));
    setWindowStart(0);
    setInfo('Ready to start simulation.');
  };

  const toggleAnimation = () => {
      if (windowStart >= TOTAL_PACKETS) {
        resetAnimation();
        setTimeout(() => setIsAnimating(true), 100);
      } else if(isAnimating) {
        setIsAnimating(false);
        setInfo('Animation paused.');
      } else {
        setIsAnimating(true);
        setInfo('Starting data transfer...');
      }
  };
  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAnimating) {
      timer = setTimeout(() => {
        const newPackets = [...packets];
        let newWindowStart = windowStart;
        let somethingChanged = false;

        // Try to send new packets within the window
        for (let i = windowStart; i < windowStart + WINDOW_SIZE && i < TOTAL_PACKETS; i++) {
          if (newPackets[i] === 'unsent') {
            newPackets[i] = 'sent';
            setInfo(`Sending packet ${i + 1}.`);
            somethingChanged = true;
            break; 
          }
        }

        // If nothing was sent, try to ACK a sent packet
        if (!somethingChanged) {
            if (newPackets[windowStart] === 'sent') {
                newPackets[windowStart] = 'acked';
                setInfo(`Packet ${windowStart + 1} acknowledged.`);
                newWindowStart++;
                somethingChanged = true;
            }
        }
        
        if (somethingChanged) {
            setPackets(newPackets);
            setWindowStart(newWindowStart);
        } else if (windowStart < TOTAL_PACKETS) {
            // This case handles when all sent packets are acked but there are more packets to send.
             // It will try to send a new packet in the next cycle.
        }
        else {
            // All packets sent and acked
            setIsAnimating(false);
            setInfo('All packets successfully transferred and acknowledged.');
        }

      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [isAnimating, packets, windowStart]);
  
  const simulationData = `Window Start: ${windowStart}, Packets status: ${packets.join(', ')}`;
  const performanceMetrics = `User is viewing the TCP Sliding Window simulation. The window starts at packet ${windowStart + 1}.`;


  return (
    <Card>
      <CardHeader>
        <CardTitle>TCP Data Transfer (Sliding Window)</CardTitle>
        <CardDescription>Visualize how TCP uses a sliding window for reliable, ordered data delivery.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-4">
          <div>
            <h4 className="font-semibold mb-2">Data Packets</h4>
            <div className="flex flex-wrap gap-2">
              {packets.map((status, index) => (
                <div
                  key={index}
                  className={cn(
                    "w-12 h-12 flex flex-col items-center justify-center rounded-md border-2 transition-all duration-300",
                    status === 'unsent' && 'bg-muted text-muted-foreground',
                    status === 'sent' && 'bg-blue-500/20 border-blue-500 text-blue-500',
                    status === 'acked' && 'bg-green-500/20 border-green-500 text-green-500',
                  )}
                >
                  <span className="font-bold text-sm">P{index + 1}</span>
                   {status === 'acked' && <Check className="w-4 h-4" />}
                   {status === 'sent' && <Package className="w-4 h-4 animate-pulse" />}
                </div>
              ))}
            </div>
          </div>
           <div>
              <h4 className="font-semibold mb-2">Sliding Window</h4>
               <div className="relative h-14 p-1 bg-muted rounded-md">
                   <div className="absolute top-1 h-12 bg-primary/20 border-2 border-primary rounded-md transition-all duration-500 ease-in-out"
                       style={{ 
                           width: `${(WINDOW_SIZE / TOTAL_PACKETS) * 100}%`,
                           left: `${(windowStart / TOTAL_PACKETS) * 100}%`
                        }}
                    >
                        <div className="text-xs text-primary-foreground text-center pt-2.5 font-semibold">Window</div>
                    </div>
               </div>
           </div>
        </div>
        <div className="p-4 border rounded-lg min-h-[6rem] text-center">
            <p className="font-medium">{info}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={toggleAnimation} disabled={isAnimating && windowStart >= TOTAL_PACKETS}>
            {isAnimating ? <Pause className="mr-2" /> : <Play className="mr-2" />}
            {isAnimating ? 'Pause' : windowStart >= TOTAL_PACKETS ? 'Replay' : 'Play'}
          </Button>
          <Button onClick={resetAnimation} variant="outline">
            <RotateCcw className="mr-2" /> Reset
          </Button>
          <AIAssistant 
            activityType="simulation" 
            topic="TCP Sliding Window Data Transfer"
            simulationData={simulationData}
            performanceMetrics={performanceMetrics} />
        </div>
      </CardContent>
    </Card>
  )
}

type UdpPacketStatus = 'unsent' | 'sending' | 'sent' | 'dropped';
type UdpPacket = { id: number; status: UdpPacketStatus };

function UdpVisualizer() {
  const [packets, setPackets] = useState<UdpPacket[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [info, setInfo] = useState('Ready to start simulation.');

  useEffect(() => {
    resetAnimation();
  }, []);

  const resetAnimation = () => {
    setIsAnimating(false);
    setPackets(Array.from({ length: 8 }, (_, i) => ({ id: i, status: 'unsent' })));
    setInfo('Ready to start UDP simulation.');
  };
  
  const toggleAnimation = () => {
    const isFinished = !packets.some(p => p.status === 'unsent' || p.status === 'sending');
    if (isFinished) {
      resetAnimation();
      setTimeout(() => setIsAnimating(true), 100);
    } else {
      setIsAnimating(!isAnimating);
      setInfo(isAnimating ? 'Animation paused.' : 'Sending UDP datagrams...');
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAnimating) {
      timer = setTimeout(() => {
        const firstUnsentIndex = packets.findIndex(p => p.status === 'unsent');
        if (firstUnsentIndex !== -1) {
          const newPackets = [...packets];
          newPackets[firstUnsentIndex].status = 'sending';
          setPackets(newPackets);
          setInfo(`Sending datagram ${firstUnsentIndex + 1}...`);
          
          setTimeout(() => {
            const dropPacket = Math.random() < 0.2; // 20% chance of dropping
            const finalStatus = dropPacket ? 'dropped' : 'sent';
            
            setPackets(prevPackets => {
                const finalPackets = [...prevPackets];
                finalPackets[firstUnsentIndex].status = finalStatus;
                return finalPackets;
            });

            setInfo(finalStatus === 'dropped' 
              ? `Datagram ${firstUnsentIndex + 1} was lost in transit!` 
              : `Datagram ${firstUnsentIndex + 1} arrived at the server.`
            );

          }, 1000);

        } else {
          setIsAnimating(false);
          setInfo('All datagrams have been sent.');
        }
      }, 500);
    }
    return () => clearTimeout(timer);
  }, [isAnimating, packets]);

  const simulationData = `Packets: ${packets.map(p => `${p.id}: ${p.status}`).join(', ')}`;
  const performanceMetrics = `User is viewing the UDP Data Transfer simulation. The current status is: ${info}`;

  return (
     <Card>
      <CardHeader>
        <CardTitle>UDP Data Transfer</CardTitle>
        <CardDescription>See how UDP sends datagrams without establishing a connection, highlighting its speed and unreliability.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative flex justify-between items-center h-60 bg-muted rounded-md p-8 overflow-hidden">
          {/* Client */}
          <div className="flex flex-col items-center gap-2 z-10">
            <Computer className="w-12 h-12" />
            <span className="font-semibold">Client</span>
          </div>

          {/* Server */}
          <div className="flex flex-col items-center gap-2 z-10">
            <Server className="w-12 h-12" />
            <span className="font-semibold">Server</span>
          </div>

          {/* Packets */}
          {packets.map((packet, index) => (
             packet.status !== 'unsent' && (
              <div
                key={packet.id}
                className={cn(
                  'absolute top-1/3 flex items-center gap-2 p-2 rounded-lg bg-card border shadow-md transition-all duration-1000 ease-in-out',
                  packet.status === 'sending' && 'left-1/2 -translate-x-1/2',
                  packet.status === 'sent' && 'right-[100px]',
                  packet.status === 'dropped' && 'left-1/2 -translate-x-1/2 opacity-0 scale-50',
                  packet.status !== 'sending' && 'left-[100px]',
                )}
                style={{top: `${20 + (index % 4) * 15}%`}}
              >
                {packet.status === 'dropped' 
                    ? <XCircle className="w-5 h-5 text-destructive" /> 
                    : <Mail className="w-5 h-5 text-primary" />
                }
                <p className="font-bold text-sm">DG {packet.id + 1}</p>
              </div>
            )
          ))}
        </div>
        <div className="p-4 border rounded-lg min-h-[6rem] text-center">
            <p className="font-medium">{info}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={toggleAnimation}>
            {isAnimating ? <Pause className="mr-2" /> : <Play className="mr-2" />}
            {isAnimating ? 'Pause' : !packets.some(p=>p.status === 'unsent') ? 'Replay' : 'Play'}
          </Button>
          <Button onClick={resetAnimation} variant="outline">
            <RotateCcw className="mr-2" /> Reset
          </Button>
          <AIAssistant 
            activityType="simulation" 
            topic="UDP Data Transfer"
            simulationData={simulationData}
            performanceMetrics={performanceMetrics} />
        </div>
      </CardContent>
    </Card>
  )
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
        <SlidingWindowVisualizer />
      </TabsContent>
      <TabsContent value="udp">
        <UdpVisualizer />
      </TabsContent>
    </Tabs>
  );
}
