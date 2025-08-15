import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { metrics as metricsData, member } from "@/lib/mock-data";
import MetricsCharts from "@/components/metrics/metrics-charts";

export default function MetricsPage() {
  return (
    <div className="grid gap-6 md:grid-cols-1">
        <Card>
            <CardHeader>
                <CardTitle>Internal Metrics</CardTitle>
                <CardDescription>
                Team resources allocated to {member.name}'s journey.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <MetricsCharts data={metricsData} />
            </CardContent>
        </Card>
    </div>
  );
}
