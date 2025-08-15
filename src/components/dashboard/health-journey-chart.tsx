'use client';

import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { HealthEvent } from '@/lib/types';
import { format } from 'date-fns';

interface HealthJourneyChartProps {
  data: HealthEvent[];
}

const CustomTooltip: FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const event = payload[0].payload as HealthEvent;
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-sm font-bold">{event.title}</span>
            <span className="text-xs text-muted-foreground">{format(new Date(event.date), "MMM d, yyyy")}</span>
            <span className="text-xs text-muted-foreground">Type: {event.type}</span>
            <span className="text-xs text-muted-foreground">By: {event.responsible}</span>
          </div>
          <div className="flex flex-col space-y-1">
             <p className="text-xs">{event.details}</p>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const HealthJourneyChart: FC<HealthJourneyChartProps> = ({ data }) => {
  const chartData = data.map(event => ({
    ...event,
    name: format(new Date(event.date), 'MMM yy'),
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Health Journey Timeline</CardTitle>
        <CardDescription>A visualization of interventions and key health events over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="date" 
              tickFormatter={(date) => format(new Date(date), 'MMM yy')}
              dy={10}
            />
            <YAxis 
                label={{ value: 'Event Impact Score', angle: -90, position: 'insideLeft', offset: 10 }} 
                domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsla(var(--primary), 0.1)' }} />
            <Legend />
            <Bar dataKey="value" name="Consultation" stackId="a" fill="hsl(var(--chart-1))" barSize={20} />
            <Bar dataKey="value" name="Test" stackId="a" fill="hsl(var(--chart-2))" barSize={20} />
            <Bar dataKey="value" name="Intervention" stackId="a" fill="hsl(var(--chart-3))" barSize={20} />
            <Bar dataKey="value" name="Wearable" stackId="a" fill="hsl(var(--chart-4))" barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default HealthJourneyChart;
