import { TcpIpVisualizer } from '@/components/visualizers/tcp-ip-visualizer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TcpIpPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>TCP/IP Suite Simulation</CardTitle>
          <CardDescription>
            Interactive simulations of TCP and UDP protocols, including the three-way handshake and data transfer.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <TcpIpVisualizer />
        </CardContent>
      </Card>
    </div>
  );
}
