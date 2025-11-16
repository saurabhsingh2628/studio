import { OsiModelVisualizer } from '@/components/visualizers/osi-model-visualizer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function OsiModelPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>OSI Layer Animation</CardTitle>
          <CardDescription>
            Visualize how data is encapsulated and decapsulated as it travels through the OSI model layers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <OsiModelVisualizer />
        </CardContent>
      </Card>
    </div>
  );
}
