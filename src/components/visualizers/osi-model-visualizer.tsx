'use client';

import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AIAssistant } from '../shared/ai-assistant';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


const osiLayers = [
  { name: 'Application', layer: 7, pdu: 'Data', color: 'bg-red-500/20 border-red-500/50', details: 'Provides network services to applications. (e.g., HTTP, FTP, SMTP)' },
  { name: 'Presentation', layer: 6, pdu: 'Data', color: 'bg-orange-500/20 border-orange-500/50', details: 'Formats and encrypts data to be presented to the Application layer. (e.g., SSL, JPEG)' },
  { name: 'Session', layer: 5, pdu: 'Data', color: 'bg-yellow-500/20 border-yellow-500/50', details: 'Establishes, manages, and terminates connections between applications. (e.g., APIs, Sockets)' },
  { name: 'Transport', layer: 4, pdu: 'Segment', color: 'bg-green-500/20 border-green-500/50', details: 'Provides reliable or unreliable delivery and error correction before retransmission. (e.g., TCP, UDP)' },
  { name: 'Network', layer: 3, pdu: 'Packet', color: 'bg-blue-500/20 border-blue-500/50', details: 'Responsible for logical addressing and routing of packets. (e.g., IP, ICMP)' },
  { name: 'Data Link', layer: 2, pdu: 'Frame', color: 'bg-indigo-500/20 border-indigo-500/50', details: 'Transfers data between adjacent network nodes in a WAN or LAN. (e.g., Ethernet, MAC)' },
  { name: 'Physical', layer: 1, pdu: 'Bits', color: 'bg-purple-500/20 border-purple-500/50', details: 'Responsible for the physical transmission of data bits. (e.g., Cables, Hubs)' },
];

const totalSteps = osiLayers.length * 2 - 1; // 7 down, 1 pause, 6 up

export function OsiModelVisualizer() {
  const [step, setStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const direction = step < osiLayers.length ? 'down' : 'up';
  const layerIndex = direction === 'down' ? step : totalSteps - step;
  const activeLayer = osiLayers[layerIndex];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAnimating && step < totalSteps) {
      timer = setTimeout(() => {
        setStep(step + 1);
      }, 1500);
    } else if (isAnimating && step >= totalSteps) {
      setIsAnimating(false);
    }
    return () => clearTimeout(timer);
  }, [isAnimating, step]);

  const toggleAnimation = () => setIsAnimating(!isAnimating);
  const resetAnimation = () => {
    setIsAnimating(false);
    setStep(0);
  };
  
  const packetPosition = useMemo(() => {
    if (step === osiLayers.length-1) return (osiLayers.length - 1) * 6; // Stay at physical layer
    return layerIndex * 6; // 6rem per layer
  }, [layerIndex, step]);


  const getPacketStructure = () => {
    const data = <span className="text-red-400">Data</span>;
    let structure = [data];

    for (let i = 0; i < osiLayers.length; i++) {
        const layer = osiLayers[i];
        const isEncapsulating = direction === 'down' && layerIndex >= i;
        const isDecapsulating = direction === 'up' && layerIndex < i;
        
        if (isEncapsulating || isDecapsulating) {
            if (layer.pdu !== 'Data' && layer.pdu !== 'Bits') {
                const header = <span key={`${layer.name}-h`} className={layer.color.replace('bg-', 'text-').replace('/20', '')}>{`[${layer.name.charAt(0)}H]`}</span>;
                structure.unshift(header);
            }
            if (layer.name === 'Data Link') {
                 const trailer = <span key={`${layer.name}-t`} className={layer.color.replace('bg-', 'text-').replace('/20', '')}>[DT]</span>;
                structure.push(trailer);
            }
        }
    }
    return structure;
  };

  const simulationData = `Current step: ${step}, Direction: ${direction}, Active Layer: ${activeLayer.name}`;
  const performanceMetrics = `User is viewing the OSI Model simulation, currently at Layer ${activeLayer.layer} (${activeLayer.name}) during the ${direction === 'down' ? 'encapsulation' : 'decapsulation'} process.`;

  return (
    <Tabs defaultValue="visualizer">
        <TabsList>
            <TabsTrigger value="visualizer">Animation</TabsTrigger>
            <TabsTrigger value="tcp-ip-comparison">TCP/IP Model</TabsTrigger>
        </TabsList>
        <TabsContent value="visualizer">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 relative h-[45rem] overflow-hidden rounded-lg bg-background p-4">
                <div
                    className="absolute left-1/2 -translate-x-1/2 w-48 p-2 rounded-lg bg-primary text-primary-foreground text-center transition-transform duration-1000 ease-in-out z-10"
                    style={{ transform: `translateY(${packetPosition}rem)` }}
                >
                    {activeLayer.pdu}
                </div>
                {osiLayers.map((layer, index) => (
                    <div
                    key={layer.layer}
                    className={cn(
                        'h-20 flex items-center justify-center my-2 rounded-lg border-2 border-dashed transition-all duration-500',
                        layer.color,
                        index === layerIndex && 'border-solid shadow-lg scale-105'
                    )}
                    >
                    <div className="text-center">
                        <p className="font-bold">L{layer.layer}: {layer.name}</p>
                        <p className="text-sm text-muted-foreground">{layer.pdu}</p>
                    </div>
                    </div>
                ))}
                </div>

                <div className="space-y-4">
                    <div className="flex space-x-2">
                        <Button onClick={toggleAnimation} size="icon">
                        {isAnimating ? <Pause /> : <Play />}
                        </Button>
                        <Button onClick={resetAnimation} size="icon" variant="outline">
                        <RotateCcw />
                        </Button>
                    </div>
                    
                    <Card>
                        <CardHeader>
                            <CardTitle>Layer Details</CardTitle>
                            <CardDescription>
                                {direction === 'down' ? 'Encapsulation' : 'Decapsulation'} at Layer {activeLayer.layer}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="font-semibold">{activeLayer.name}</p>
                            <p>{activeLayer.details}</p>
                            <AIAssistant 
                              activityType="simulation" 
                              topic={`OSI Model - ${activeLayer.name} Layer`}
                              simulationData={simulationData}
                              performanceMetrics={performanceMetrics}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Packet Structure</CardTitle>
                        </CardHeader>
                        <CardContent className="font-code text-sm break-all p-2 bg-muted rounded">
                            {getPacketStructure()}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </TabsContent>
        <TabsContent value="tcp-ip-comparison">
             <Card>
                <CardHeader>
                    <CardTitle>OSI vs. TCP/IP Model</CardTitle>
                    <CardDescription>A comparison of the layers in the OSI and TCP/IP networking models.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <h3 className="font-semibold text-lg">OSI Model</h3>
                            {osiLayers.map(layer => (
                                <div key={layer.layer} className={cn("p-2 rounded border", layer.color)}>
                                    {layer.name}
                                </div>
                            ))}
                        </div>
                         <div className="space-y-2 flex flex-col">
                            <h3 className="font-semibold text-lg">TCP/IP Model</h3>
                            <div className="p-2 rounded border bg-red-500/20 border-red-500/50 flex-grow flex flex-col justify-center">Application</div>
                            <div className="p-2 rounded border bg-green-500/20 border-green-500/50 flex-grow flex flex-col justify-center">Transport</div>
                            <div className="p-2 rounded border bg-blue-500/20 border-blue-500/50 flex-grow flex flex-col justify-center">Internet</div>
                            <div className="p-2 rounded border bg-indigo-500/20 border-indigo-500/50 flex-grow flex flex-col justify-center">Network Access</div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
    </Tabs>
  );
}
