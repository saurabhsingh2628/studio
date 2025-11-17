'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ErrorDetectionVisualizer } from './error-detection-visualizer';
import { ArqProtocolVisualizer } from './arq-visualizer';


export function ErrorControlVisualizer() {
  return (
    <Tabs defaultValue="detection">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="detection">Error Detection</TabsTrigger>
        <TabsTrigger value="arq">ARQ Protocols</TabsTrigger>
      </TabsList>
      <TabsContent value="detection">
        <ErrorDetectionVisualizer />
      </TabsContent>
      <TabsContent value="arq">
        <ArqProtocolVisualizer />
      </TabsContent>
    </Tabs>
  );
}
