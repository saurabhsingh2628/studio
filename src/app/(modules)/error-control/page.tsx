import { ErrorControlVisualizer } from '@/components/visualizers/error-control-visualizer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ErrorControlPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Error Detection & Correction</CardTitle>
          <CardDescription>
            Simulate various techniques used to detect and correct errors in data transmission.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ErrorControlVisualizer />
        </CardContent>
      </Card>
    </div>
  );
}
